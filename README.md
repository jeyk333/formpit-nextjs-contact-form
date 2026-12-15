# Next.js freelancer site with a contact form

A one-page site for freelancers and small studios, built with Next.js (App Router) and TypeScript: hero, services, process, FAQ and a working contact form. The form needs no API route, server action or backend. Messages are delivered by [Formpit](https://formpit.com), a form backend with a reply inbox: you get each message by email and can reply from the dashboard.

**Live demo:** [formpit-nextjs-contact-form.vercel.app](https://formpit-nextjs-contact-form.vercel.app)

![Screenshot of the template](./screenshot.png)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjeyk333%2Fformpit-nextjs-contact-form&env=NEXT_PUBLIC_FORMPIT_FORM_ID&envDescription=Your%20Formpit%20form%20id%2C%20the%20last%20part%20of%20your%20endpoint%20URL&envLink=https%3A%2F%2Fformpit.com)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/jeyk333/formpit-nextjs-contact-form)

## Setup (2 minutes)

1. Create a free form at [formpit.com](https://formpit.com). The free plan covers 500 submissions a month on unlimited forms, no card needed.
2. Copy your form id: the last part of your endpoint, `https://formpit.com/f/<form id>`.
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMPIT_FORM_ID`. On Vercel or Netlify, add it as an environment variable instead (the Vercel button asks for it).
4. Edit `site.config.ts` with your name, services, process, FAQ and contact details.
5. Run it:

```bash
npm install
npm run dev
```

## What's included

- One config file (`site.config.ts`) for all the text, so you can make it yours without touching components
- Light and dark mode: follows the visitor's system setting, with a toggle in the header that remembers their choice
- Responsive layout, keyboard focus styles, a skip link and reduced-motion support
- A contact form with name, email, project type, budget and message
- Sends with `fetch` and shows a thank-you state, no page reload
- Still works before JavaScript loads: the form has a real `action`, so it posts normally and Formpit shows a thank-you page
- A hidden honeypot field (`_gotcha`) that catches simple bots, and a `_subject` field that sets the email subject
- Fully static: no API routes, nothing to secure, nothing that counts against serverless limits

## Customize the form

- **Add a field:** add any input with a `name` in `components/ContactForm.tsx`, for example `<input name="phone" />`. It shows up in your submissions automatically.
- **Change the options:** edit `topics` and `budgets` in `site.config.ts`.
- **Replies:** the `email` field is used as the reply-to address, so you can answer from your Formpit inbox.
- **Use just the form:** copy `components/ContactForm.tsx` into your own project and render `<ContactForm />` on any page.

## More guides

- [Formpit docs](https://formpit.com/docs)
- [Next.js contact form with server actions](https://formpit.com/blog/nextjs-server-actions-contact-form)
- [Next.js integration guide](https://formpit.com/integrations/nextjs)

## License

MIT
