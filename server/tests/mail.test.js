const assert = require("node:assert/strict");
const test = require("node:test");
const {
  createTransportOptions,
  getSmtpConfigurationIssue,
  getSmtpDiagnostic
} = require("../smtp-config");

const sampleSettings = {
  smtpHost: "smtp.example.com",
  smtpPort: 587,
  smtpSecure: false,
  smtpUser: "your-smtp-username",
  smtpPass: "your-smtp-password",
  smtpFrom: "MOFID DIGITAL ACADEMY <noreply@example.com>"
};

test("sample SMTP values are rejected with a safe diagnostic", () => {
  const issue = getSmtpConfigurationIssue(sampleSettings);

  assert.equal(issue.code, "SMTP_CONFIG_PLACEHOLDER");
  assert.match(issue.message, /SMTP_HOST/);
  assert.match(issue.message, /SMTP_USER/);
  assert.match(issue.message, /SMTP_PASS/);
  assert.match(issue.message, /SMTP_FROM/);
  assert.doesNotMatch(issue.message, /your-smtp-password|noreply@example\.com/);
});

test("missing SMTP settings are identified by variable name only", () => {
  const issue = getSmtpConfigurationIssue({
    smtpHost: "smtp.provider.test",
    smtpPort: 587,
    smtpSecure: false,
    smtpUser: "",
    smtpPass: "",
    smtpFrom: ""
  });

  assert.equal(issue.code, "SMTP_CONFIG_MISSING");
  assert.match(issue.message, /SMTP_USER/);
  assert.match(issue.message, /SMTP_PASS/);
  assert.doesNotMatch(issue.message, /password|secret/i);
});

test("port 587 requires STARTTLS and transport diagnostics omit server responses", () => {
  const settings = {
    smtpHost: "smtp.provider.test",
    smtpPort: 587,
    smtpSecure: false,
    smtpUser: "mailer",
    smtpPass: "dummy-secret",
    smtpFrom: "MOFID Academy <noreply@academy.test>"
  };
  const options = createTransportOptions(settings);
  const diagnostic = getSmtpDiagnostic(Object.assign(new Error("private response"), {
    code: "EAUTH",
    command: "AUTH PLAIN",
    responseCode: 535,
    response: "private response"
  }));

  assert.equal(options.secure, false);
  assert.equal(options.requireTLS, true);
  assert.equal(options.tls.minVersion, "TLSv1.2");
  assert.equal(options.auth.pass, "dummy-secret");
  assert.equal(diagnostic.code, "EAUTH");
  assert.equal(diagnostic.responseCode, 535);
  assert.equal(diagnostic.command, "AUTH PLAIN");
  assert.equal(Object.prototype.hasOwnProperty.call(diagnostic, "response"), false);
  assert.doesNotMatch(JSON.stringify(diagnostic), /private response|dummy-secret/);
});

test("EDNS diagnostics preserve only Nodemailer's safe original DNS error code", () => {
  const diagnostic = getSmtpDiagnostic(Object.assign(new Error("private DNS details"), {
    code: "EDNS",
    originalCode: "ECONNREFUSED",
    hostname: "private.smtp.host"
  }));

  assert.equal(diagnostic.code, "EDNS");
  assert.equal(diagnostic.originalCode, "ECONNREFUSED");
  assert.match(diagnostic.diagnosis, /خادم DNS/);
  assert.doesNotMatch(JSON.stringify(diagnostic), /private DNS details|private\.smtp\.host/);
});
