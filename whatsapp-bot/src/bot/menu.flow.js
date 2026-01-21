const whatsappService = require('../services/whatsapp.service');
const menuService = require('../services/menu.service');
const sessionService = require('../services/session.service');

const handle = async (message, session) => {
    const to = message.from;
    const incomingId = message.interactive?.button_reply?.id || message.interactive?.list_reply?.id;

    if (incomingId === 'MENU_Main') {
        // Show Categories
        const categories = await menuService.getCategories();
        // Construct list message or buttons if few categories

        let sections = [{
            title: 'Menu Categories',
            rows: categories.map(c => ({ id: `MENU_CAT_${c._id}`, title: c.name, description: c.description || '' }))
        }];

        await whatsappService.sendInteractiveMessage(to, {
            type: 'list',
            body: { text: 'Here are our menu categories. Please select one:' },
            action: {
                button: 'Categories',
                sections: sections
            }
        });

        await sessionService.updateSession(to, { state: 'MENU_BROWSING' });
    } else if (incomingId && incomingId.startsWith('MENU_CAT_')) {
        const catId = incomingId.replace('MENU_CAT_', '');
        const items = await menuService.getItemsByCategory(catId);

        // Show items in this category
        // Since WhatsApp lists have limits, handling large menus requires pagination, but for MVP we assume small menu
        let rows = items.map(item => ({
            id: `ORDER_ADD_${item._id}`,
            title: item.name,
            description: `₹${item.price} - ${item.description || ''}`.substring(0, 70)
        }));

        await whatsappService.sendInteractiveMessage(to, {
            type: 'list',
            body: { text: 'Select an item to add to your cart:' },
            action: {
                button: 'Menu Items',
                sections: [{ title: 'Items', rows: rows }]
            }
        });
    }
};

module.exports = { handle };
