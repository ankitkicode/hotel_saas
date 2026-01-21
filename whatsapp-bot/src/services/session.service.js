const Session = require('../db/models/Session');

const getSession = async (phone) => {
    let session = await Session.findOne({ phone });
    if (!session) {
        session = new Session({ phone, state: 'START', data: {} });
        await session.save();
    }
    return session;
};

const updateSession = async (phone, updates) => {
    console.log(`Updating session for ${phone}:`, updates);
    return await Session.findOneAndUpdate(
        { phone },
        { $set: { ...updates, updatedAt: Date.now() } },
        { new: true, upsert: true }
    );
};

const clearSession = async (phone) => {
    return await Session.findOneAndDelete({ phone });
};

module.exports = {
    getSession,
    updateSession,
    clearSession
};
