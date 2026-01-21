const whatsappService = require('../services/whatsapp.service');

const handle = async (message, session) => {
    const to = message.from;
    await whatsappService.sendTextMessage(to, "❌ Sorry, I didn't understand that.\n\nPlease type 'Hi' to start over or select an option from the menu.");
};

module.exports = { handle };
