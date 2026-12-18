# NIKE PREMIUM STORE — Cash on Delivery Funnel

A production-oriented Next.js App Router storefront with a product landing page, prefilled checkout, Google Sheets order storage, two transactional emails, and a thank-you page. Online payment is intentionally excluded.

> This is an independent demo storefront. Nike trademarks and product names belong to their respective owner. Verify inventory, authorization, pricing, and commercial terms before using the project in production.

## Architecture and order flow

- **Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Google Sheets API, and Nodemailer over SMTP.
- **Landing page:** The shopper selects one of five products and a quantity. Product prices come from the shared catalog in `lib/products.ts`.
- **Checkout:** `/checkout` receives only the product slug and quantity in the URL. It displays the corresponding product, price per piece, and live total automatically.
- **Submission:** The browser sends customer details, product slug, and quantity as JSON to `POST /api/order`. It never sends authoritative prices.
- **Server validation:** The API validates all customer fields, looks up the product on the server, and calculates the total again. This prevents price manipulation in browser tools.
- **Google Sheets:** A service account appends the validated order to the configured spreadsheet tab.
- **Email:** Only after the spreadsheet append succeeds, Nodemailer sends a professional business notification and a customer confirmation email. If email delivery fails after the row is saved, the API returns a specific warning with the order ID so the shopper does not unknowingly create a duplicate.
- **Completion:** After every required action succeeds, the client redirects to `/thank-you` with a safe order summary.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and add your credentials.
3. Start the app:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, such as `https://your-domain.com` |
| `BUSINESS_EMAIL` | Address that receives new-order notifications |
| `EMAIL_FROM` | Verified sender shown to customers |
| `BRAND_NAME` | Brand used in email templates |
| `GOOGLE_SHEET_ID` | ID between `/d/` and `/edit` in the Google Sheet URL |
| `GOOGLE_SHEET_TAB_NAME` | Tab that receives rows; defaults to `Orders` |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Google Cloud service-account email |
| `GOOGLE_PRIVATE_KEY` | Service-account private key, with line breaks stored as `\n` |
| `SMTP_HOST` | SMTP server, normally `smtp.gmail.com` for Gmail |
| `SMTP_PORT` | `465` for implicit TLS or `587` for STARTTLS |
| `SMTP_USER` | SMTP/Gmail username |
| `SMTP_PASS` | SMTP password or Gmail App Password; never use your regular Google password |
| `EMAIL_SERVICE_API_KEY` | Reserved for a future API-based email provider; not used by the SMTP implementation |
| `FRONTEND_URL` | Allowed request origin; use the exact deployed origin without a trailing slash |

Never commit `.env.local`. The `.gitignore` already excludes it.

## Create and configure Google Sheets

1. Create a Google Spreadsheet and rename the target tab to `Orders` (or set another `GOOGLE_SHEET_TAB_NAME`).
2. In row 1, add these headers in columns A–M, in this exact order:

   ```text
   Order ID | Date & Time | Customer Name | Phone Number | Email Address | Exact Location | Product Name | Quantity | Price Per Piece | Total Price | Payment Method | Order Status | Notes
   ```

3. Select row 1 and use **Data → Create a filter**. Freeze row 1 from **View → Freeze → 1 row**.
4. Select column L from row 2 downward. Choose **Data → Data validation → Dropdown** and add: `New Order`, `Order Confirmed`, `Order Ongoing`, `Delivered`, and `Cancelled`.
5. In Google Cloud Console, create or select a project, enable **Google Sheets API**, create a service account, and create a JSON key for it.
6. Copy `client_email` to `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `private_key` to `GOOGLE_PRIVATE_KEY`. Keep the escaped `\n` line breaks when pasting the key into Vercel.
7. Copy the spreadsheet ID from `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit` to `GOOGLE_SHEET_ID`.
8. Share the spreadsheet with the service-account email as **Editor**. The API cannot append rows until this step is complete.

## Configure Gmail SMTP

1. Turn on 2-Step Verification for the Google account.
2. Create a Google **App Password** for Mail.
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER` to the Gmail address, and `SMTP_PASS` to the 16-character App Password.
4. Set `BUSINESS_EMAIL` and `EMAIL_FROM`. Some Gmail accounts require `EMAIL_FROM` to match `SMTP_USER`.

For higher-volume production sending, replace SMTP with a transactional provider such as Resend, Brevo, or SendGrid and verify your sending domain.

## Test order submission

1. Run `npm run typecheck` and `npm run build`.
2. With no credentials configured, submit an order and confirm the UI displays a clear missing-configuration message without redirecting.
3. Add Google credentials only, submit, and confirm a row is added. The response should warn that email is not configured; note that this creates a real sheet row.
4. Add SMTP credentials and submit a new order with an email inbox you control.
5. Confirm one row appears with a unique ID and `New Order` status, the business inbox receives the internal notification, the customer inbox receives the confirmation, and the browser reaches `/thank-you`.
6. Test invalid email, phone, and empty-location values. Double-click the submit button to confirm the loading lock prevents duplicate browser submissions.

## Deploy to Vercel

1. Push the project to a private GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository, and keep the detected Next.js settings.
3. Add every required environment variable under **Project Settings → Environment Variables** for Production and Preview as appropriate.
4. Set `NEXT_PUBLIC_SITE_URL` and `FRONTEND_URL` to the final HTTPS origin. A strict `FRONTEND_URL` means Vercel preview domains will be rejected unless you configure a matching Preview value.
5. Deploy. Then run the complete live-order test above.

## Product/image notes

The supplied image text identifies `Air Max 270` and `Pegasus 41`, while the original pricing list named `Air Max Pulse` and `ZoomX Invincible Run`. To avoid visually mislabeling products, this build uses the names visible in the images and maps those two supplied price points to the corresponding pictured products. Edit `lib/products.ts` when final inventory and prices are confirmed.
