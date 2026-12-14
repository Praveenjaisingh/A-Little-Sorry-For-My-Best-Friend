module.exports = (req, res) => {
  res.status(200).json({
    whatsapp: (process.env.WHATSAPP_NUMBER || '').replace(/\D/g, ''),
    wish: process.env.WISH_MESSAGE || '',
  });
};
