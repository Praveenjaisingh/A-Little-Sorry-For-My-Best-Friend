const nodemailer = require('nodemailer');

let lastSent = 0; // simple guard against repeated clicks

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  if (Date.now() - lastSent < 30000) return res.status(429).json({ ok: false });

  const { MAIL_USER, MAIL_PASS, MAIL_TO, WISH_MESSAGE } = process.env;
  if (!MAIL_USER || !MAIL_PASS) {
    console.error('MAIL_USER or MAIL_PASS is missing');
    return res.status(500).json({ ok: false });
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: MAIL_USER, pass: MAIL_PASS },
  });

  try {
    lastSent = Date.now();
    await transport.sendMail({
      from: MAIL_USER,
      to: MAIL_TO || MAIL_USER,
      subject: 'Your Bestie sent you a wish 💗',
      text: WISH_MESSAGE || "Hi! 💗 I saw your little sorry. Sending you a wish: may we always stay happy, and let's talk soon. 🌸",
    });
    res.status(200).json({ ok: true });
  } catch (err) {
    lastSent = 0;
    console.error(err.message);
    res.status(500).json({ ok: false });
  }
};
