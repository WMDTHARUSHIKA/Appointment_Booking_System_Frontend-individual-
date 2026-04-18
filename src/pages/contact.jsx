import { Link } from "react-router-dom";
import { BiPhone, BiEnvelope, BiMap, BiTime } from "react-icons/bi";

function ContactCard({ icon, title, value, sub }) {
  return (
    <div className="rounded-2xl bg-white border border-primary/10 p-6 shadow-sm">
      <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4 border border-secondary/10">
        {icon}
      </div>
      <h3 className="text-primary font-black text-lg">{title}</h3>
      <p className="text-primary mt-2 font-semibold">{value}</p>
      {sub && <p className="text-primary/60 text-sm mt-2 leading-6">{sub}</p>}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="w-full min-h-[calc(100vh-100px)] bg-accent">
      {/* Top banner */}
      <section className="bg-secondary text-white border-b border-secondary/20">
        <div className="max-w-6xl mx-auto px-4 py-12 lg:py-16">
          <p className="text-white/80 font-black uppercase tracking-wider text-xs">
            Contact
          </p>
          <h1 className="text-3xl lg:text-5xl font-black mt-3">
            Need help booking?
          </h1>
          <p className="text-white/80 mt-5 max-w-3xl leading-8">
            Ask about service availability, time slots, booking status, or general support.
            We’ll respond as soon as possible.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="h-12 px-6 rounded-xl bg-white text-secondary font-black flex items-center justify-center hover:bg-white/90 transition"
            >
              Browse Services
            </Link>

            <a
              href="https://wa.me/94700000000"
              target="_blank"
              rel="noreferrer"
              className="h-12 px-6 rounded-xl border border-white/30 text-white font-black flex items-center justify-center hover:bg-white hover:text-secondary transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-6xl mx-auto px-4 py-12 lg:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ContactCard
            icon={<BiPhone size={24} />}
            title="Phone"
            value="+94 70 000 0000"
            sub="Mon–Sat, 9:00AM – 6:00PM"
          />
          <ContactCard
            icon={<BiEnvelope size={24} />}
            title="Email"
            value="support@example.com"
            sub="We reply within 24 hours"
          />
          <ContactCard
            icon={<BiMap size={24} />}
            title="Location"
            value="Your City, Sri Lanka"
            sub="Visit our clinic for assistance"
          />
          <ContactCard
            icon={<BiTime size={24} />}
            title="Working Hours"
            value="Mon–Sat"
            sub="9:00AM – 6:00PM"
          />
        </div>

        {/* Bottom help block */}
        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-primary/10 shadow-sm p-7">
            <h2 className="text-xl font-black text-primary">Quick help</h2>
            <ul className="mt-4 space-y-2 text-primary/70 leading-7 text-sm">
              <li>• Confirm available time slots before booking.</li>
              <li>• Ask for service details (duration, provider, fee).</li>
              <li>• Report booking issues or login problems.</li>
              <li>• Request booking status updates.</li>
            </ul>

            <div className="mt-6 rounded-2xl bg-accent border border-primary/10 p-5">
              <p className="text-primary font-black">Tip</p>
              <p className="text-primary/70 mt-2 text-sm leading-7">
                When contacting, include your booking ID (if available) for faster support.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-primary/10 shadow-sm p-7">
            <h2 className="text-xl font-black text-primary">Contact options</h2>
            <p className="text-primary/60 mt-2 leading-7">
              Choose the fastest way to reach us.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="tel:+94700000000"
                className="h-12 rounded-xl bg-secondary text-white font-black flex items-center justify-center hover:opacity-90 transition"
              >
                Call Now
              </a>

              <a
                href="mailto:support@example.com"
                className="h-12 rounded-xl bg-white border border-primary/15 text-primary font-black flex items-center justify-center hover:bg-accent transition"
              >
                Email Us
              </a>

              <a
                href="https://wa.me/94700000000"
                target="_blank"
                rel="noreferrer"
                className="h-12 rounded-xl bg-primary text-white font-black flex items-center justify-center hover:opacity-90 transition"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}