import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';

export function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.18em] text-trust">Contact</p>
        <h1 className="mt-3 text-4xl font-black">Talk to TrustWave BD</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Send a message for product questions, delivery updates, or business support.
        </p>
        <div className="mt-8 space-y-4 rounded-md bg-white p-5 shadow-sm">
          <p className="flex items-center gap-3"><Phone className="text-trust" /> +880 1712-345678</p>
          <p className="flex items-center gap-3"><Mail className="text-trust" /> hello@trustwavebd.com</p>
          <p className="flex items-center gap-3"><MapPin className="text-trust" /> Dhaka, Bangladesh</p>
          <div className="flex gap-2 pt-2">
            <a className="icon-btn" href="https://facebook.com" aria-label="Facebook"><Facebook size={18} /></a>
            <a className="icon-btn" href="https://instagram.com" aria-label="Instagram"><Instagram size={18} /></a>
          </div>
        </div>
      </div>
      <form className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <input className="field" placeholder="Your name" required />
          <input className="field" placeholder="Phone number" required />
          <input className="field sm:col-span-2" type="email" placeholder="Email address" />
          <textarea className="field min-h-36 sm:col-span-2" placeholder="Message" required />
        </div>
        <button className="btn-primary mt-5 w-full justify-center py-3" type="submit">Send Message</button>
      </form>
    </section>
  );
}
