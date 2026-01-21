const whatsappService = require('../services/whatsapp.service');
const sessionService = require('../services/session.service');
const TableBooking = require('../db/models/TableBooking');
const { parse, isValid, isBefore, startOfToday } = require('date-fns');
const adminService = require('../services/admin.service');

const handle = async (message, session) => {
    const to = message.from;
    const incomingId = message.interactive?.button_reply?.id;
    const text = message.text ? message.text.body : '';

    if (incomingId === 'BOOK_Start') {
        await whatsappService.sendTextMessage(to, "Please enter the Date for your booking (YYYY-MM-DD):");
        await sessionService.updateSession(to, { state: 'BOOK_WAIT_DATE' });

    } else if (session.state === 'BOOK_WAIT_DATE') {
        // Validate Date
        const parsedDate = new Date(text);

        if (isNaN(parsedDate.getTime())) {
            await whatsappService.sendTextMessage(to, "❌ Invalid date format.\nPlease enter date as YYYY-MM-DD (e.g., 2025-12-31).");
            return;
        }

        if (isBefore(parsedDate, startOfToday())) {
            await whatsappService.sendTextMessage(to, "❌ You cannot book for a past date.\nPlease enter a valid upcoming date.");
            return;
        }

        await sessionService.updateSession(to, { state: 'BOOK_WAIT_TIME', data: { ...session.data, bookingDate: text } });
        await whatsappService.sendTextMessage(to, "Great! What time? (HH:MM) e.g. 19:30");

    } else if (session.state === 'BOOK_WAIT_TIME') {
        // Simple Time regex
        const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
        if (!timeRegex.test(text)) {
            await whatsappService.sendTextMessage(to, "❌ Invalid time format.\nPlease enter time as HH:MM (e.g., 19:30).");
            return;
        }

        await sessionService.updateSession(to, { state: 'BOOK_WAIT_GUESTS', data: { ...session.data, bookingTime: text } });
        await whatsappService.sendTextMessage(to, "How many guests? (Max 20)");

    } else if (session.state === 'BOOK_WAIT_GUESTS') {
        const guests = parseInt(text);
        if (isNaN(guests) || guests < 1 || guests > 20) {
            await whatsappService.sendTextMessage(to, "Please enter a valid number of guests (1-20).");
            return;
        }

        const data = session.data;
        const booking = new TableBooking({
            customerPhone: to,
            date: new Date(data.bookingDate),
            time: data.bookingTime,
            guests: guests,
            status: 'CONFIRMED'
        });
        await booking.save();

        await whatsappService.sendTextMessage(to, `✅ *Table Confirmed!*\n\n📅 Date: ${data.bookingDate}\n⏰ Time: ${data.bookingTime}\n👥 Guests: ${guests}\n\nWe look forward to hosting you!`);

        await adminService.notifyAdmin('NEW_BOOKING', { phone: to, date: data.bookingDate, time: data.bookingTime, guests });

        await sessionService.updateSession(to, { state: 'START', data: {} });
    }
};

module.exports = { handle };
