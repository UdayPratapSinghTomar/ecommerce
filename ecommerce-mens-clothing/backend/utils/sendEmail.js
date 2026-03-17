const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, text, html }) => {
  // If SMTP env vars are not set, fallback to console (for dev)
  const transporter = nodemailer.createTransport(
    process.env.EMAIL_HOST
      ? {
          host: process.env.EMAIL_HOST,
          port: process.env.EMAIL_PORT || 587,
          secure: process.env.EMAIL_SECURE === 'true',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        }
      : {
          jsonTransport: true,
        }
  );

  const message = {
    from: process.env.EMAIL_FROM || 'no-reply@shop.co',
    to,
    subject,
    text,
    html,
  };

  const info = await transporter.sendMail(message);
  if (!process.env.EMAIL_HOST) {
    // Log the email content for dev when transport is jsonTransport
    console.log('Email sent (dev):', info.message);
  }
  return info;
};

module.exports = sendEmail;
