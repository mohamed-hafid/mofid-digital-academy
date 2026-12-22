const nodemailer = require("nodemailer");
const config = require("./config");
const { createTransportOptions, getSmtpConfigurationIssue } = require("./smtp-config");

let transporter;

function getTransporter() {
  const issue = getSmtpConfigurationIssue(config);
  if (issue) {
    const error = new Error(issue.message);
    error.code = issue.code;
    throw error;
  }
  if (!transporter) {
    transporter = nodemailer.createTransport(createTransportOptions(config));
  }
  return transporter;
}

async function sendAccountEmail({ to, token, purpose, locale = "en" }) {
  const verify = purpose === "verify_email";
  const query = verify ? "verify" : "reset";
  const url = `${config.publicAppUrl}/?${query}=${encodeURIComponent(token)}&lang=${locale}#account`;
  const french = locale === "fr";
  const arabic = locale === "ar";
  const subject = verify
    ? arabic ? "تحقق من بريدك الإلكتروني — MOFID Digital Academy" : french ? "Confirmez votre adresse e-mail — MOFID Digital Academy" : "Verify your email — MOFID Digital Academy"
    : arabic ? "إعادة تعيين كلمة المرور — MOFID Digital Academy" : french ? "Réinitialisez votre mot de passe — MOFID Digital Academy" : "Reset your password — MOFID Digital Academy";
  const action = verify
    ? arabic ? "تأكيد عنوان البريد الإلكتروني" : french ? "Confirmer mon adresse e-mail" : "Verify my email"
    : arabic ? "اختيار كلمة مرور جديدة" : french ? "Choisir un nouveau mot de passe" : "Choose a new password";
  const intro = verify
    ? arabic ? "تأكد من بريدك الإلكتروني لتفعيل حسابك." : french ? "Confirmez votre adresse pour activer votre compte." : "Confirm your email address to activate your account."
    : arabic ? "استخدم هذا الرابط لاختيار كلمة مرور جديدة." : french ? "Utilisez ce lien pour choisir un nouveau mot de passe." : "Use this link to choose a new password.";
  const validity = verify
    ? arabic ? "تنتهي صلاحية هذا الرابط خلال 24 ساعة ولا يمكن استخدامه إلا مرة واحدة." : french ? "Ce lien expire dans 24 heures et ne peut être utilisé qu'une fois." : "This one-time link expires in 24 hours."
    : arabic ? "تنتهي صلاحية هذا الرابط خلال ساعة ولا يمكن استخدامه إلا مرة واحدة." : french ? "Ce lien expire dans une heure et ne peut être utilisé qu'une fois." : "This one-time link expires in one hour.";
  await getTransporter().sendMail({
    from: config.smtpFrom,
    to,
    subject,
    text: `${intro}\n\n${url}\n\n${validity}\n`,
    html: `<p>${escapeHtml(intro)}</p><p><a href="${escapeHtml(url)}">${escapeHtml(action)}</a></p><p>${escapeHtml(validity)}</p><p>MOFID Digital Academy</p>`
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

module.exports = {
  sendAccountEmail
};
