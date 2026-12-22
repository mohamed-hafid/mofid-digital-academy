"use strict";

const nodemailer = require("nodemailer");
const config = require("../config");
const { createTransportOptions, getSmtpConfigurationIssue, getSmtpDiagnostic } = require("../smtp-config");

async function verifySmtp() {
  const issue = getSmtpConfigurationIssue(config);
  if (issue) {
    console.error(`SMTP preflight failed: ${issue.code}`);
    process.exitCode = 1;
    return;
  }

  const transporter = nodemailer.createTransport(createTransportOptions(config));
  try {
    await transporter.verify();
    console.log("SMTP preflight succeeded. No email was sent.");
  } catch (error) {
    const diagnostic = getSmtpDiagnostic(error);
    console.error(`SMTP preflight failed: ${diagnostic.code} — ${diagnostic.diagnosis}`);
    process.exitCode = 1;
  } finally {
    transporter.close();
  }
}

verifySmtp();
