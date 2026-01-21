const whatsappService = require('../services/whatsapp.service');
const sessionService = require('../services/session.service');

const handle = async (message, session) => {
    const to = message.from;

    // Reset state to START or similar if needed, though router might have handled it.

    const welcomeText = `👋 Welcome to our Hotel!\n\nHow can we serve you today?\n\nPlease select an option below:`;

    const options = {
        type: 'button',
        body: { text: welcomeText },
        action: {
            buttons: [
                { type: 'reply', reply: { id: 'MENU_Main', title: 'View Menu 🍽️' } },
                { type: 'reply', reply: { id: 'BOOK_Start', title: 'Book a Table 📅' } },
                { type: 'reply', reply: { id: 'ORDER_Status', title: 'Order Status 📦' } }
            ]
        }
    };

    await whatsappService.sendInteractiveMessage(to, options);
};

module.exports = { handle };
