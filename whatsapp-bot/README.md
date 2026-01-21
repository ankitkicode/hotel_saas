# WhatsApp Hotel & Restaurant Chatbot

A production-ready WhatsApp chatbot for hotels and restaurants.

## Features
- View Menu
- Place Order
- Book a Table
- Contact Hotel
- Automated Order Management

## Setup

### 1. WhatsApp Configuration
To connect to real WhatsApp, follow the [WhatsApp Setup Guide](./WHATSAPP_SETUP.md).

### 2. Install Dependencies
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` (if using example) and fill in:
   - `PORT`: Server port (default 3000)
   - `MONGODB_URI`: Connection string
   - `WHATSAPP_*`: Cloud API credentials

3. **Run Locally**
   ```bash
   npm run dev
   ```

## Folder Structure
- `src/bot`: Chatbot flows and logic
- `src/services`: Business logic and external API calls
- `src/db`: Database connection and models
