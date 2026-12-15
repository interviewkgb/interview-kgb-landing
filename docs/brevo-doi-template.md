# Locally Managed Brevo Double Opt-In Email Template

The HTML for InterviewKGB's Double Opt-In (DOI) confirmation email is version-controlled in this repository at:

- `emails/early-access-confirmation.html`

Git is the single source of truth. Do **not** edit this template manually in Brevo's visual editor—sync changes through the API script instead so local code and Brevo never drift.

## Prerequisites & Sender Configuration

1. In Brevo, verify your sending domain (SPF/DKIM) and create an active, verified sender under **Senders, Domains & Dedicated IPs -> Senders**.
2. Ensure your `BREVO_API_KEY` has permissions for **Transactional Email / SMTP Templates** and **Contacts**.
3. Set these server-side environment variables in `.env.local` (never commit `.env.local`):

```dotenv
BREVO_API_KEY=xkeysib-...
BREVO_SENDER_EMAIL=hello@interviewkgb.com
BREVO_SENDER_NAME=InterviewKGB
BREVO_WISHLIST_LIST_ID=3
BREVO_SUCCESS_URL=https://interviewkgb.com/confirmation-success
```

> `BREVO_SENDER_EMAIL` must match an already-verified sender in your Brevo account.

## 1. Create the Template for the First Time

Leave `BREVO_DOI_TEMPLATE_ID` unset (or empty) in `.env.local`, then run:

```bash
npm run brevo:sync-template
```

What happens:
1. Reads `emails/early-access-confirmation.html` and validates that it contains `{{ params.DOIurl }}` (and does not use `{{ doubleoptin }}`).
2. Calls `POST https://api.brevo.com/v3/smtp/templates` with `isActive: true`, `tag: "optin"`, your verified sender, subject `"Confirm your InterviewKGB beta access"`, and the local HTML.
3. Calls `GET https://api.brevo.com/v3/smtp/templates/{templateId}` to verify both:
   - `isActive === true`
   - `doiTemplate === true`
   If either flag is `false`, the script exits with a non-zero status and explains why.
4. Prints the newly assigned numeric **Template ID** (without modifying `.env.local` or printing your API key).

## 2. Configure the Returned Template ID

Copy the printed numeric template ID (for example `42`) into:

1. **Local development (`.env.local`):**
   ```dotenv
   BREVO_DOI_TEMPLATE_ID=42
   ```
2. **Production / Preview (Vercel Project Settings -> Environment Variables):**
   Add `BREVO_DOI_TEMPLATE_ID=42` (server-side only, no `NEXT_PUBLIC_` prefix).

## 3. Update the Template After Editing Local HTML

Whenever you edit `emails/early-access-confirmation.html`:

1. Keep `BREVO_DOI_TEMPLATE_ID` set in `.env.local`.
2. Ensure the CTA link still points to `{{ params.DOIurl }}`.
3. Run:
   ```bash
   npm run brevo:sync-template
   ```

Because `BREVO_DOI_TEMPLATE_ID` is set, the script sends `PUT https://api.brevo.com/v3/smtp/templates/{templateId}` to update the existing template in place, then re-runs `GET /v3/smtp/templates/{templateId}` to confirm `isActive === true` and `doiTemplate === true`.
