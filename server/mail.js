const nodemailer = require("nodemailer");
const config = require("./config");

let transporter;

function getTransporter() {
  if (!config.smtpHost || !config.smtpUser || !config.smtpPass || !config.smtpFrom) {
    throw new Error("SMTP is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and SMTP_FROM.");
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpSecure,
      auth: { user: config.smtpUser, pass: config.smtpPass }
    });
  }
  return transporter;
}

async function sendAccountEmail({ to, token, purpose, locale = "en" }) {
  const verify = purpose === "verify_email";
  const query = verify ? "verify" : "reset";
  const url = `${config.publicAppUrl}/?${query}=${encodeURIComponent(token)}&lang=${locale}#account`;
  const french = locale === "fr";
  const subject = verify
    ? french ? "Confirmez votre adresse e-mail — MOFID Digital Academy" : "Verify your email — MOFID Digital Academy"
    : french ? "Réinitialisez votre mot de passe — MOFID Digital Academy" : "Reset your password — MOFID Digital Academy";
  const action = verify
    ? french ? "Confirmer mon adresse e-mail" : "Verify my email"
    : french ? "Choisir un nouveau mot de passe" : "Choose a new password";
  const intro = verify
    ? french ? "Confirmez votre adresse pour activer votre compte." : "Confirm your email address to activate your account."
    : french ? "Utilisez ce lien pour choisir un nouveau mot de passe." : "Use this link to choose a new password.";
  const validity = verify
    ? french ? "Ce lien expire dans 24 heures et ne peut être utilisé qu'une fois." : "This one-time link expires in 24 hours."
    : french ? "Ce lien expire dans une heure et ne peut être utilisé qu'une fois." : "This one-time link expires in one hour.";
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

module.exports = { sendAccountEmail };
