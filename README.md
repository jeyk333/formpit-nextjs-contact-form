# Next.js contact form starter

A Next.js (App Router) contact page that works without an API route, a server action or any backend. Messages are delivered by [Formpit](https://formpit.com), a form backend with a reply inbox: you get each message by email and can reply from the dashboard.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjeyk333%2Fformpit-nextjs-contact-form&env=NEXT_PUBLIC_FORMPIT_FORM_ID&envDescription=Your%20Formpit%20form%20id%2C%20the%20last%20part%20of%20your%20endpoint%20URL&envLink=https%3A%2F%2Fformpit.com)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/jeyk333/formpit-nextjs-contact-form)

## Setup (2 minutes)

1. Create a free form at [formpit.com](https://formpit.com). The free plan covers 500 submissions a month on unlimited forms, no card needed.
2. Copy your form id: the last part of your endpoint, `https://formpit.com/f/<form id>`.
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMPIT_FORM_ID`. On Vercel or Netlify, add it as an environment variable instead (the Vercel button asks for it).
4. Run it:

```bash
npm install
npm run dev
```

## What's included

- A client component (`components/ContactForm.tsx`) with name, email and message fields
- Sends with `fetch` and shows a success or error message, no page reload
- Still works before JavaScript loads: the form has a real `action`, so it posts normally and Formpit shows a thank-you page
- A hidden honeypot field (`_gotcha`) that catches simple bots
- A `_subject` field that sets the subject of the email you receive
- No API route, so nothing to secure and nothing that counts against serverless limits

## Customize

- **Add a field:** add any input with a `name`, for example `<input name="phone" />`. It shows up in your submissions automatically.
- **Change the email subject:** edit the `_subject` value.
- **Replies:** the `email` field is used as the reply-to address, so you can answer from your Formpit inbox.
- **Use it in your own app:** copy `components/ContactForm.tsx` into your project and render `<ContactForm />` on any page.

## More guides

- [Formpit docs](https://formpit.com/docs)
- [Next.js contact form with server actions](https://formpit.com/blog/nextjs-server-actions-contact-form)
- [Next.js integration guide](https://formpit.com/integrations/nextjs)

## License

MIT
