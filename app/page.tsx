import ContactForm from "@/components/ContactForm";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/site.config";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">{site.name}</a>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#faq">FAQ</a>
            <a href="#contact" className="btn btn-small">Contact</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero wrap">
          <p className="eyebrow"><span className="dot" aria-hidden="true" />{site.hero.eyebrow}</p>
          <h1>{site.hero.heading}</h1>
          <p className="hero-text">{site.hero.text}</p>
          <div className="actions">
            <a href="#contact" className="btn">{site.hero.primary}</a>
            <a href="#services" className="btn btn-ghost">{site.hero.secondary}</a>
          </div>
        </section>

        <section id="services" className="section wrap" aria-labelledby="services-h">
          <h2 id="services-h">Services</h2>
          <div className="grid grid-3">
            {site.services.map((s, i) => (
              <article key={s.title} className="card">
                <span className="num" aria-hidden="true">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="section wrap" aria-labelledby="process-h">
          <h2 id="process-h">How it works</h2>
          <ol className="steps">
            {site.steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="section wrap" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions</h2>
          <div className="faq">
            {site.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="section wrap contact" aria-labelledby="contact-h">
          <div className="contact-intro">
            <h2 id="contact-h">{site.contact.heading}</h2>
            <p>{site.contact.text}</p>
            <dl className="details">
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Location</dt><dd>{site.location}</dd></div>
            </dl>
          </div>
          <div className="card form-card">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Contact form powered by <a href="https://formpit.com">Formpit</a></span>
      </footer>
    </>
  );
}
