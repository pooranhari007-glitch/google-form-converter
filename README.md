# HTML → Google Form Converter

Convert an HTML questionnaire into a Google Form with email notifications and QR code.

## Live Demo (Proposal Preview)
**https://pooranhari007-glitch.github.io/google-form-converter/**

## What's Included

| Deliverable | Description |
|-------------|-------------|
| HTML parser source | `questions.html` — source questions file |
| Google Apps Script | `scripts/google-apps-script.js` — auto-creates Google Form |
| Email notifications | Trigger sends email on every new response |
| QR code | Auto-generated on demo page; script includes QR URL helper |
| Mobile-friendly UI | Responsive Google Forms-style layout |

## Setup Google Form (5 minutes)

1. Open [script.google.com](https://script.google.com) → **New project**
2. Paste contents of `scripts/google-apps-script.js`
3. Change `ADMIN_EMAIL` to your notification email
4. Run **`createFormFromQuestions`** → Authorize
5. Check **Execution log** for the public Form URL
6. Run **`createSubmitTrigger`** for email on each submission
7. Run **`getQRCodeUrl`** to get printable QR code link

## Email Notifications

Two layers:
- **Google Forms built-in:** Responses tab → ⋮ → "Get email notifications for new responses"
- **Apps Script trigger:** Sends formatted email to `ADMIN_EMAIL` on submit

## Replace with Client's HTML

Edit `questions.html` with your client's questions, then update the Apps Script fields to match (or extend the script to parse HTML automatically).

## QR Code

The live demo generates a QR code pointing to the form URL. For the final Google Form, use the URL from step 4 above with any QR generator, or run `getQRCodeUrl()` in Apps Script.
