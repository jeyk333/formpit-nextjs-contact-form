import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <main className="card">
        <h1>Get in touch</h1>
        <p className="lead">Send a message and I&apos;ll reply by email.</p>
        <ContactForm />
      </main>
      <footer>
        Form powered by <a href="https://formpit.com">Formpit</a>
      </footer>
    </>
  );
}
