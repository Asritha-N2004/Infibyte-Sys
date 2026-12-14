# Infibyte Systems website

The site uses Vite to build static HTML for each page. Shared templates live in `src/pages.js` and the catalog lives in `src/content.js`. The generator creates the local `.site/` directory before development and production builds. Only the contact endpoint requires a server.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev -- --host 0.0.0.0
npm run build
npm run preview
```

In GitHub Codespaces, open the forwarded Vite port. Restart the dev command after editing the page templates, catalog, styles or client script so they are copied into the development tree.

## Vercel and contact delivery

Import the repository into Vercel. The configuration builds to `dist/` and the Node function at `api/contact.js` handles `/api/contact`.

Copy `.env.example` to `.env.local` for local integration checks. Set the same variables in Vercel for each deployment environment that should deliver mail.

- `RESEND_API_KEY` is a server-only Resend API key with sending access.
- `CONTACT_FROM_EMAIL` must belong to a domain verified in Resend.
- `CONTACT_TO_EMAIL` defaults to `manjunath@infibyte.com`.
- `CONTACT_SITE_HOST` is optional and allows the public host if a proxy changes the request Host header. Use the hostname without a scheme.

The endpoint confirms that Resend accepted a valid enquiry for delivery. With credentials missing or the provider unavailable, the form keeps the user's message and directs them to the email links. After configuring a deployment, submit a non-sensitive test enquiry and confirm receipt in the target inbox.

## Published content

The [Infibyte Udemy instructor profile](https://www.udemy.com/user/bharath-k-335/) supports the description of its practice resources. Each course links directly to its publisher listing. The header uses a project-created mark because the checkout contained no source logo. The portfolio has an empty state pending approved project material. WhatsApp requires a verified company phone number.
