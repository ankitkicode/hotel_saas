const sessionService = require('../services/session.service');
const greetingFlow = require('./greeting.flow');
const menuFlow = require('./menu.flow');
const orderFlow = require('./order.flow');
const bookingFlow = require('./booking.flow');
const fallbackFlow = require('./fallback.flow');

const routeMessage = async (message) => {
    const from = message.from; // Phone number
    const session = await sessionService.getSession(from);

    console.log(`Routing message from ${from}. Current State: ${session.state}`);

    // If message is "Hi", "Hello", "Start", reset session and show greeting
    const textBody = message.text ? message.text.body.toLowerCase() : '';
    if (['hi', 'hello', 'start', 'details'].includes(textBody)) {
        await sessionService.updateSession(from, { state: 'START', data: {} });
        return await greetingFlow.handle(message, session);
    }

    // Interactive button replies often have IDs we can route by
    if (message.type === 'interactive') {
        const replyId = message.interactive.button_reply ? message.interactive.button_reply.id :
            (message.interactive.list_reply ? message.interactive.list_reply.id : null);

        if (replyId) {
            if (replyId.startsWith('MENU_')) return await menuFlow.handle(message, session);
            if (replyId.startsWith('ORDER_')) return await orderFlow.handle(message, session);
            if (replyId.startsWith('BOOK_')) return await bookingFlow.handle(message, session);
        }
    }

    // State-based routing
    switch (true) {
        case session.state === 'START':
            return await greetingFlow.handle(message, session);
        case session.state.startsWith('MENU_'):
            return await menuFlow.handle(message, session);
        case session.state.startsWith('ORDER_'):
            return await orderFlow.handle(message, session);
        case session.state.startsWith('BOOK_'):
            return await bookingFlow.handle(message, session);
        default:
            return await fallbackFlow.handle(message, session);
    }
};

module.exports = { routeMessage };
