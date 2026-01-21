const axios = require('axios');

const sendMessage = async (to, type, content) => {
    try {
        const url = `https://graph.facebook.com/v17.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
        const token = process.env.WHATSAPP_ACCESS_TOKEN;

        let data = {
            messaging_product: 'whatsapp',
            to: to,
            type: type,
        };

        if (type === 'text') {
            data.text = { body: content };
        } else if (type === 'interactive') {
            data.interactive = content;
        }

        console.log(`⬆️ [OUTGOING MESSAGE] To: ${to} Type: ${type}`);
        // console.log(JSON.stringify(data, null, 2)); // Uncomment for full payload

        const response = await axios.post(url, data, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        console.log(`✅ Message Sent. ID: ${response.data.messages[0].id}\n`);
    } catch (error) {
        // MOCK MODE for Local Testing
        if (!process.env.WHATSAPP_ACCESS_TOKEN || error.response?.data?.error?.code === 100) {
            console.log(`\n🤖 [MOCK WHATSAPP] To: ${to}`);
            if (content.body) {
                console.log(`📝 Text: ${JSON.stringify(content.body)}`);
                if (content.action) console.log(`🔘 Buttons: ${JSON.stringify(content.action.buttons)}`);
                if (content.action && content.action.sections) console.log(`📜 List: ${JSON.stringify(content.action.sections[0].rows)}`);
            } else if (typeof content === 'string') {
                console.log(`📝 Text: ${content}`);
            } else {
                console.log(`📦 Payload: ${JSON.stringify(content, null, 2)}`);
            }
            console.log('-----------------------------------\n');
            return;
        }
        console.error('Error sending WhatsApp message:', error.response ? error.response.data : error.message);
    }
};

const sendTextMessage = async (to, text) => {
    return sendMessage(to, 'text', text);
};

const sendInteractiveMessage = async (to, interactiveBody) => {
    return sendMessage(to, 'interactive', interactiveBody);
};

module.exports = {
    sendMessage,
    sendTextMessage,
    sendInteractiveMessage
};
