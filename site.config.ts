// Everything you'd change to make this site yours lives here.
export const site = {
  name: "Alex Rivera",
  role: "Freelance product designer",
  title: "Alex Rivera · Product designer",
  description: "Freelance product designer helping early-stage teams ship clear, fast interfaces.",
  email: "hello@example.com",
  location: "Remote, working worldwide",

  hero: {
    eyebrow: "Available for new projects",
    heading: "Design that helps small teams ship faster.",
    text: "I work with early-stage startups on product design, design systems and marketing sites, from first sketch to handoff.",
    primary: "Start a project",
    secondary: "See services",
  },

  services: [
    { title: "Product design", text: "User flows, wireframes and polished UI for web and mobile apps, ready for your engineers." },
    { title: "Design systems", text: "A component library in Figma and code, so new screens take hours, not weeks." },
    { title: "Marketing sites", text: "Landing pages that explain what you do in five seconds and turn visitors into signups." },
  ],

  steps: [
    { title: "Intro call", text: "A short call to understand your product, your users and what success looks like." },
    { title: "Proposal", text: "A clear scope, timeline and fixed price within two working days." },
    { title: "Design and iterate", text: "Weekly check-ins with work you can click through, not just screenshots." },
    { title: "Handoff", text: "Organized files, specs and a walkthrough with your developers." },
  ],

  faqs: [
    { q: "How soon can you start?", a: "Usually within two weeks. Send a message and I'll tell you my next opening." },
    { q: "Do you work with developers?", a: "Yes. I hand off in Figma and can work directly in your codebase for small fixes." },
    { q: "What does a project cost?", a: "Most projects are a fixed price agreed up front. The contact form has a budget field to help us find the right scope." },
  ],

  contact: {
    heading: "Let's work together",
    text: "Tell me a little about your project. I reply to every message within one working day.",
    topics: ["Product design", "Design system", "Marketing site", "Something else"],
    budgets: ["Under $2,000", "$2,000 to $5,000", "$5,000 to $10,000", "Over $10,000", "Not sure yet"],
  },

  // Your Formpit form id: the last part of your endpoint, https://formpit.com/f/<form id>.
  // Set it as NEXT_PUBLIC_FORMPIT_FORM_ID in .env.local or your hosting settings.
  formpitFormId: process.env.NEXT_PUBLIC_FORMPIT_FORM_ID || "YOUR_FORM_ID",
};
