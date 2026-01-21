const notifyAdmin = async (type, details) => {
    // In a real app, this would send an SMS, Email, or WhatsApp message to the Hotel Owner
    console.log(`\n🔔 [ADMIN NOTIFICATION] 🔔`);
    console.log(`Type: ${type}`);
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log(`Details:`, details);
    console.log(`------------------------------\n`);
};

module.exports = { notifyAdmin };
