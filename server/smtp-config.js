function getSmtpConfigurationIssue(smtpConfig) {
  const required = ["smtpHost", "smtpUser", "smtpPass", "smtpFrom"];
  const missing = required
    .filter(name => !String(smtpConfig[name] || "").trim())
    .map(name => `SMTP_${name.slice(4).toUpperCase()}`);
  if (missing.length > 0) {
    return {
      code: "SMTP_CONFIG_MISSING",
      message: `Missing required settings: ${missing.join(", ")}.`
    };
  }

  const placeholders = [];
  if (/(^|\.)example\.(com|net|org)$/i.test(smtpConfig.smtpHost.trim())) placeholders.push("SMTP_HOST");
  if (/^(your(?:[-_].*)?|change[-_]?me|placeholder|smtp[-_]username)$/i.test(smtpConfig.smtpUser.trim())) {
    placeholders.push("SMTP_USER");
  }
  if (/^(your(?:[-_].*)?|change[-_]?me|placeholder|smtp[-_]password|<.*>)$/i.test(smtpConfig.smtpPass.trim())) {
    placeholders.push("SMTP_PASS");
  }
  if (/@example\.(com|net|org)\b/i.test(smtpConfig.smtpFrom)) placeholders.push("SMTP_FROM");
  if (placeholders.length > 0) {
    return {
      code: "SMTP_CONFIG_PLACEHOLDER",
      message: `Replace sample placeholder settings: ${placeholders.join(", ")}.`
    };
  }

  if ((smtpConfig.smtpPort === 465 && !smtpConfig.smtpSecure)
    || (smtpConfig.smtpPort === 587 && smtpConfig.smtpSecure)) {
    return {
      code: "SMTP_TLS_MISMATCH",
      message: "For port 465 use SMTP_SECURE=true; for port 587 use SMTP_SECURE=false."
    };
  }

  return null;
}

function createTransportOptions(smtpConfig) {
  const secure = Boolean(smtpConfig.smtpSecure);
  return {
    host: smtpConfig.smtpHost,
    port: smtpConfig.smtpPort,
    secure,
    requireTLS: !secure,
    auth: { user: smtpConfig.smtpUser, pass: smtpConfig.smtpPass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
    tls: {
      minVersion: "TLSv1.2",
      servername: smtpConfig.smtpHost
    }
  };
}

function getSmtpDiagnostic(error) {
  const code = typeof error?.code === "string" && /^[A-Z0-9_-]{1,32}$/i.test(error.code)
    ? error.code
    : "UNKNOWN";
  const originalCode = typeof error?.originalCode === "string" && /^[A-Z0-9_-]{1,32}$/i.test(error.originalCode)
    ? error.originalCode
    : undefined;
  const responseCode = Number.isInteger(error?.responseCode) ? error.responseCode : undefined;
  const diagnoses = {
    SMTP_CONFIG_MISSING: "أضف إعدادات SMTP المطلوبة إلى ملف .env.",
    SMTP_CONFIG_PLACEHOLDER: "استبدل قيم SMTP التجريبية ببيانات مزود البريد.",
    SMTP_TLS_MISMATCH: "إعداد SMTP_SECURE لا يتوافق مع المنفذ المحدد.",
    EAUTH: "رفض مزود البريد المصادقة؛ تحقق من SMTP_USER وSMTP_PASS وكلمة مرور التطبيق.",
    ECONNECTION: "تعذر إنشاء اتصال بخادم SMTP؛ تحقق من SMTP_HOST والمنفذ وإمكانية الوصول للشبكة.",
    ESOCKET: "تعذر اتصال SMTP أو تفاوض TLS؛ تحقق من إعدادات TLS والمنفذ.",
    ETIMEDOUT: "انتهت مهلة اتصال SMTP؛ تحقق من المضيف والمنفذ والجدار الناري.",
    EDNS: "فشل محلل DNS داخل Nodemailer؛ تحقق من إعدادات DNS المتاحة لعملية Node.js.",
    ENOTFOUND: "لم يتم العثور على خادم SMTP؛ تحقق من SMTP_HOST.",
    EENVELOPE: "رفض مزود البريد المرسل أو المستلم؛ تحقق من SMTP_FROM واعتماد عنوان المرسل.",
    ETLS: "فشل تفاوض TLS مع خادم SMTP؛ تحقق من إعدادات الأمان والمنفذ."
  };
  const dnsDiagnoses = {
    EAI_AGAIN: "فشل استعلام DNS مؤقتاً؛ تحقق من خادم DNS وأعد المحاولة.",
    ETIMEOUT: "انتهت مهلة استعلام DNS؛ تحقق من الوصول إلى خادم DNS.",
    ECONNREFUSED: "رفض خادم DNS الاستعلام؛ تحقق من إعدادات خادم DNS.",
    ENOTFOUND: "لم يتم العثور على سجل DNS لاسم خادم SMTP.",
    ENODATA: "لم يُرجع DNS عنواناً للمضيف؛ تحقق من سجلات DNS."
  };
  const details = {
    code,
    diagnosis: code === "EDNS" && originalCode
      ? dnsDiagnoses[originalCode] || `فشل محلل DNS داخل Nodemailer (السبب الأصلي: ${originalCode}).`
      : diagnoses[code] || "راجع بيانات SMTP وإعدادات مزود البريد."
  };
  if (originalCode !== undefined) details.originalCode = originalCode;
  if (responseCode !== undefined) details.responseCode = responseCode;
  if (typeof error?.command === "string" && /^[A-Z ]{1,24}$/i.test(error.command)) {
    details.command = error.command;
  }
  return details;
}

module.exports = {
  createTransportOptions,
  getSmtpConfigurationIssue,
  getSmtpDiagnostic
};
