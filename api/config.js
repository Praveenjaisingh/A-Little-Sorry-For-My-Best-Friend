module.exports = (req, res) => {
  const digits = (process.env.CONTACT_NUMBER || process.env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  res.status(200).json({
    // more than 10 digits means the country code is included, so add "+"
    phone: digits.length > 10 ? '+' + digits : digits,
    whatsapp: (process.env.WHATSAPP_NUMBER || '').replace(/\D/g, ''),
    wish: process.env.WISH_MESSAGE || '',
  });
};
