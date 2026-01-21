const axios = require('axios');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const sendMsg = async (text) => {
    const url = 'http://localhost:3000/api/webhook';
    const from = '919876543210'; // Test user

    const payload = {
        object: 'whatsapp_business_account',
        entry: [{
            changes: [{
                value: {
                    messages: [{
                        from: from,
                        text: { body: text },
                        type: 'text'
                    }]
                }
            }]
        }]
    };

    try {
        await axios.post(url, payload);
    } catch (error) {
        console.error('Error sending message:', error.message);
    }
};

const sendInteractive = async (id) => {
    const url = 'http://localhost:3000/api/webhook';
    const from = '919876543210';

    const payload = {
        object: 'whatsapp_business_account',
        entry: [{
            changes: [{
                value: {
                    messages: [{
                        from: from,
                        type: 'interactive',
                        interactive: {
                            button_reply: { id: id, title: 'Test Action' }
                        }
                    }]
                }
            }]
        }]
    };

    try {
        await axios.post(url, payload);
    } catch (error) {
        console.error('Error sending action:', error.message);
    }
};

console.log('🤖 WhatsApp Bot CLI Tester');
console.log('-----------------------------------');
console.log('Type a message and press Enter.');
console.log('Type "BUTTON:<ID>" to simulate a button click (e.g., BUTTON:MENU_Main)');
console.log('Observe the SERVER LOGS for the Bot\'s reply.');
console.log('-----------------------------------\n');

const ask = () => {
    rl.question('You: ', async (input) => {
        if (input.startsWith('BUTTON:')) {
            await sendInteractive(input.replace('BUTTON:', '').trim());
        } else if (input) {
            await sendMsg(input);
        }

        // Give a little time for server async logs to appear before prompting again
        setTimeout(ask, 500);
    });
};

ask();
