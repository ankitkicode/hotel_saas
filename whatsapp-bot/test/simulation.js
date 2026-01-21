const axios = require('axios');

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

const sendMsg = async (from, text = null, interactiveId = null) => {
    const url = 'http://localhost:3000/api/webhook';
    let message = { from, type: 'text', text: { body: text } };

    if (interactiveId) {
        message = {
            from,
            type: 'interactive',
            interactive: {
                button_reply: { id: interactiveId, title: 'Test Button' }
            }
        };
    }

    const payload = {
        object: 'whatsapp_business_account',
        entry: [{ changes: [{ value: { messages: [message] } }] }]
    };

    try {
        await axios.post(url, payload);
    } catch (e) {
        console.error('Error sending:', e.message);
    }
};

const runSimulation = async () => {
    const phone = '919876543210';
    console.log('--- Starting Advanced Simulation ---');

    console.log('1. Greeting');
    await sendMsg(phone, 'Hi');
    await delay(1000);

    console.log('2. Start Booking');
    await sendMsg(phone, null, 'BOOK_Start');
    await delay(1000);

    console.log('3. Invalid Date Test');
    await sendMsg(phone, 'invalid-date');
    await delay(1000);

    console.log('4. Valid Date');
    await sendMsg(phone, '2027-12-31');
    await delay(1000);

    console.log('5. Valid Time');
    await sendMsg(phone, '20:00');
    await delay(1000);

    console.log('6. Confirm Guests');
    await sendMsg(phone, '4');
    await delay(1000);

    console.log('--- Simulation Complete ---');
};

runSimulation();
