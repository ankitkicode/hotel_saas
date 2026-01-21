# How to Test with Real WhatsApp

To connect this bot to your actual WhatsApp, follow these steps:

## 1. Set up Meta Developer Account
1. Go to [developers.facebook.com](https://developers.facebook.com/).
2. Create an account and log in.
3. Click **My Apps** -> **Create App**.
4. Select **Other** > **Next** > **Business** > **Next**.
5. Give it a name (e.g., "Hotel Bot") and create it.

## 2. Add WhatsApp Product
1. In your app dashboard, scroll down to find **WhatsApp** and click **Set up**.
2. Select a Meta Business Account (or create one).
3. You will land on the **API Setup** page.

## 3. Get Credentials (Test Numbers)
On the API Setup page, look for:
- **Temporary Access Token**: Copy this.
- **Phone Number ID**: Copy this.

Update your `.env` file with these values:
```env
WHATSAPP_PHONE_NUMBER_ID=your_copied_phone_number_id
WHATSAPP_ACCESS_TOKEN=your_copied_access_token
WHATSAPP_VERIFY_TOKEN=my_secret_token_123
```
*Note: Set `WHATSAPP_VERIFY_TOKEN` to any random string you like.*

### Where will messages come from?
- **Test Mode**: Meta provides a free **Test Number** (e.g., `+1 555-0123`). You will see this on the API Setup page under "From".
- **Production**: You can add your own business number by clicking **Add Phone Number** in the dashboard.

## 4. Expose Local Server (Ngrok)
Since your bot runs on `localhost`, Meta/WhatsApp cannot reach it. You need a tunnel.
1. Install [ngrok](https://ngrok.com/download) (or use `npx localtunnel`).
2. Run ngrok for port 3000:
   ```bash
   ngrok http 3000
   ```
3. Copy the `https` URL (e.g., `https://a1b2-c3d4.ngrok-free.app`).

## 5. Configure Webhook
1. Go back to your Meta App Dashboard > **WhatsApp** > **Configuration**.
2. Find **Webhook** and click **Edit**.
3. **Callback URL**: Paste your ngrok URL + `/api/webhook`
   - Example: `https://a1b2-c3d4.ngrok-free.app/api/webhook`
4. **Verify Token**: Enter the same token from your `.env` (e.g., `my_secret_token_123`).
5. Click **Verify and Save**.
6. Under **Webhook Fields**, click **Manage** and subscribe to:
   - `messages`

## 6. Test It!
1. Add your personal phone number to the **To** field in the API Setup page (Test Number section).
2. Send a message like "Hi" from your phone to the test number provided by Meta.
3. Your bot should reply!
