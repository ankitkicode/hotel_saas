const whatsappService = require('../services/whatsapp.service');
const orderService = require('../services/order.service');
const menuService = require('../services/menu.service');
const sessionService = require('../services/session.service');
const adminService = require('../services/admin.service');

const handle = async (message, session) => {
    const to = message.from;
    const incomingId = message.interactive?.button_reply?.id || message.interactive?.list_reply?.id;
    let textBody = message.text ? message.text.body : '';

    // Logic: Order Add
    if (incomingId && incomingId.startsWith('ORDER_ADD_')) {
        const itemId = incomingId.replace('ORDER_ADD_', '');
        const item = await menuService.getMenuItemById(itemId);

        // Add to cart in session
        let cart = session.data.cart || [];
        cart.push({ itemId, name: item.name, price: item.price });
        await sessionService.updateSession(to, { data: { ...session.data, cart } });

        await whatsappService.sendInteractiveMessage(to, {
            type: 'button',
            body: { text: `✅ Added ${item.name} to cart.\n\nCart Total: ₹${cart.reduce((sum, i) => sum + i.price, 0)}` },
            action: {
                buttons: [
                    { type: 'reply', reply: { id: 'MENU_Main', title: 'Add More Items' } },
                    { type: 'reply', reply: { id: 'ORDER_CHECKOUT', title: 'Checkout 🛍️' } }
                ]
            }
        });

        // Logic: Checkout Options
    } else if (incomingId === 'ORDER_CHECKOUT') {
        let cart = session.data.cart || [];
        if (cart.length === 0) {
            return await whatsappService.sendTextMessage(to, "Your cart is empty! View the menu to add items.");
        }

        await whatsappService.sendInteractiveMessage(to, {
            type: 'button',
            body: { text: "How would you like to receive your order?" },
            action: {
                buttons: [
                    { type: 'reply', reply: { id: 'ORDER_TYPE_DINEIN', title: 'Dine-In 🍽️' } },
                    { type: 'reply', reply: { id: 'ORDER_TYPE_DELIVERY', title: 'Delivery 🛵' } },
                    { type: 'reply', reply: { id: 'ORDER_CLEAR', title: 'Clear Cart 🗑️' } }
                ]
            }
        });

        // Logic: Clear Cart
    } else if (incomingId === 'ORDER_CLEAR') {
        await sessionService.updateSession(to, { data: { ...session.data, cart: [] } });
        await whatsappService.sendTextMessage(to, "🗑️ Cart cleared.");
        await whatsappService.sendInteractiveMessage(to, {
            type: 'button',
            body: { text: "What would you like to do next?" },
            action: {
                buttons: [{ type: 'reply', reply: { id: 'MENU_Main', title: 'View Menu' } }]
            }
        });

        // Logic: Order Type
    } else if (incomingId === 'ORDER_TYPE_DINEIN') {
        // Proceed to confirm directly for dine-in (MVP)
        // Could ask for Table Number here ideally
        await sessionService.updateSession(to, { state: 'ORDER_CONFIRM_FLOW', data: { ...session.data, orderType: 'DINE_IN' } });
        await showOrderSummary(to, session.data.cart, 'DINE_IN');

    } else if (incomingId === 'ORDER_TYPE_DELIVERY') {
        await sessionService.updateSession(to, { state: 'ORDER_WAIT_ADDRESS', data: { ...session.data, orderType: 'DELIVERY' } });
        await whatsappService.sendTextMessage(to, "📍 Please enter your full delivery address:");

        // Logic: Address Input
    } else if (session.state === 'ORDER_WAIT_ADDRESS') {
        await sessionService.updateSession(to, { state: 'ORDER_CONFIRM_FLOW', data: { ...session.data, address: textBody } });
        await showOrderSummary(to, session.data.cart, 'DELIVERY', textBody);

        // Logic: Confirm Order
    } else if (incomingId === 'ORDER_CONFIRM_FINAL') {
        let cart = session.data.cart || [];
        if (cart.length === 0) return;

        const total = cart.reduce((sum, i) => sum + i.price, 0);
        const orderItems = cart.map(i => ({ menuItem: i.itemId, quantity: 1, name: i.name, price: i.price }));

        // TODO: Pass Address/OrderType to createOrder (need model update or store in notes)
        const orderType = session.data.orderType;
        const address = session.data.address || 'N/A';

        // Improve CreateOrder to accept notes/type if needed, for MVP we append to internal logs or use existing fields
        const order = await orderService.createOrder(to, orderItems, total);

        await whatsappService.sendTextMessage(to, `🎉 Order Placed Successfully!\n\nID: #${order._id.toString().slice(-6)}\nType: ${orderType}\n${orderType === 'DELIVERY' ? 'Address: ' + address : ''}\n\nWe will notify you when it's ready.`);

        await adminService.notifyAdmin('NEW_ORDER', { orderId: order._id, type: orderType, total, items: orderItems.length });

        await sessionService.updateSession(to, { data: { ...session.data, cart: [] }, state: 'START' });
    }
};

const showOrderSummary = async (to, cart, type, address = null) => {
    const summary = cart.map(i => `${i.name} - ₹${i.price}`).join('\n');
    const total = cart.reduce((sum, i) => sum + i.price, 0);
    const addrStr = address ? `\n📍 ${address}` : '';

    await whatsappService.sendInteractiveMessage(to, {
        type: 'button',
        body: { text: `🛍️ *Confirm Order*\n\n${summary}\n\nType: ${type}${addrStr}\n*Total: ₹${total}*` },
        action: {
            buttons: [
                { type: 'reply', reply: { id: 'ORDER_CONFIRM_FINAL', title: 'Place Order ✅' } },
                { type: 'reply', reply: { id: 'ORDER_CHECKOUT', title: 'Back' } }
            ]
        }
    });
};

module.exports = { handle };
