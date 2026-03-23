const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "coldblf@gmail.com",
    pass: "hzkj iprf plcd lujq",
  },
});

const sendVerificationEmail = async (email, token) => {
  const link = `http://localhost:5000/api/verify/${token}`;

  const mailOptions = {
    from: `"UniFinder" coldblf@gmail.com`,
    to: email,
    subject: "Verify your UniFinder account",
    html: `
      <h2>Welcome to UniFinder 🎓</h2>
      <p>Please verify your email to activate your account.</p>
      <p>
        <a href="${link}" style="background:#4f46e5;color:white;padding:10px 20px;border-radius:6px;text-decoration:none;">
          Verify Email
        </a>
      </p>
      <p>If the button doesn't work, copy this link:</p>
      <p>${link}</p>
    `,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = sendVerificationEmail;