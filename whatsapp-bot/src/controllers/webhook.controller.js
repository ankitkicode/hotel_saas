const messageRouter = require('../bot/messageRouter');

const verifyWebhook = (req, res) => {
    const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    } else {
        res.sendStatus(403); // Just in case
    }
};

const handleIncomingMessage = async (req, res) => {
    // Return 200 immediately to acknowledge receipt
    res.sendStatus(200);

    const body = req.body;
    console.log('⬇️ [INCOMING WEBHOOK] ⬇️');
    console.log(JSON.stringify(body, null, 2));
    console.log('-----------------------------------');

    if (body.object === 'whatsapp_business_account') {
        if (body.entry && body.entry[0].changes && body.entry[0].changes[0].value.messages && body.entry[0].changes[0].value.messages[0]) {
            const message = body.entry[0].changes[0].value.messages[0];

            // Async processing
            try {
                await messageRouter.routeMessage(message);
            } catch (error) {
                console.error('Error routing message:', error);
            }
        }
    }
};

module.exports = {
    verifyWebhook,
    handleIncomingMessage
};
