// src/pages/LandingPage.jsx
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BiCalendarCheck,
  BiChevronLeft,
  BiChevronRight,
  BiSearch,
  BiShieldQuarter,
  BiTimeFive,
  BiUserCheck,
} from "react-icons/bi";

// ✅ Hero images from src/assets (Vite requires imports)
import hero1 from "../assets/1st.jpg";
import hero2 from "../assets/2nd.jpg";
import hero3 from "../assets/3rd.jpg";
import hero4 from "../assets/4th.jpg";

const BRAND = "#0f172a";

// ---------------- UI blocks ----------------
function StatCard({ label, value }) {
  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur border border-white/10 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
      <p className="text-xs uppercase tracking-wider text-[#0f172a]/60 font-extrabold">
        {label}
      </p>
      <p className="text-3xl font-black text-[#0f172a] mt-2">{value}</p>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur border border-white/10 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
      <div className="w-11 h-11 rounded-2xl bg-[#0f172a]/10 text-[#0f172a] flex items-center justify-center mb-4 ring-1 ring-[#0f172a]/15">
        {icon}
      </div>
      <h3 className="text-[#0f172a] font-black">{title}</h3>
      <p className="text-[#0f172a]/70 text-sm mt-2 leading-6">{desc}</p>
    </div>
  );
}

function ServiceMini({ s }) {
  return (
    <Link
      to={`/services/${s.serviceId || s._id}`}
      className="group rounded-3xl bg-white border border-[#0f172a]/10 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition flex gap-4"
    >
      <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#0f172a]/10 bg-slate-50">
        <img
          src={s?.images?.[0] || "/images/default-service.png"}
          alt={s?.name || "Service"}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider">
          {s.category || "Service"}
        </p>
        <p className="text-[#0f172a] font-extrabold line-clamp-1">{s.name}</p>
        <p className="text-[#0f172a]/60 text-sm line-clamp-1">
          {s.provider ? `Provider: ${s.provider}` : "Quick booking available"}
        </p>
      </div>
    </Link>
  );
}

function StepCard({ icon, title, desc }) {
  return (
    <div className="rounded-3xl bg-white border border-[#0f172a]/10 p-6 shadow-sm">
      <div className="w-11 h-11 rounded-2xl bg-[#0f172a] text-white flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-[#0f172a] font-black">{title}</h3>
      <p className="text-[#0f172a]/70 text-sm mt-2 leading-6">{desc}</p>
    </div>
  );
}

function TestimonialCard({ name, role, text }) {
  return (
    <div className="rounded-3xl bg-white border border-[#0f172a]/10 p-6 shadow-sm">
      <p className="text-[#0f172a]/80 leading-7">“{text}”</p>
      <div className="mt-4">
        <p className="font-black text-[#0f172a]">{name}</p>
        <p className="text-sm text-[#0f172a]/60">{role}</p>
      </div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-3xl bg-white border border-[#0f172a]/10 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
      >
        <span className="font-black text-[#0f172a]">{q}</span>
        <span className="text-[#0f172a]/60 font-black">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="px-6 pb-6 text-sm text-[#0f172a]/70 leading-6">
          {a}
        </div>
      )}
    </div>
  );
}

// ---------------- HERO ----------------
function HeroSlider({ servicesCount, q, setQ, onSearch, slides }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!slides?.length || slides.length === 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides]);

  if (!slides?.length) return null;
  const slide = slides[idx];

  return (
    <section className="w-full bg-[#0f172a]">
      <div className="relative w-full overflow-hidden border-y border-white/10 shadow-2xl min-h-[560px] bg-[#0f172a]">
        {/* Images */}
        <div className="absolute inset-0">
          {slides.map((s, i) => (
            <img
              key={i}
              src={s.image}
              alt={s.title}
              className={[
                "absolute inset-0 w-full h-full object-cover",
                "transition-all duration-700 ease-out",
                i === idx ? "opacity-100 scale-[1.04]" : "opacity-0 scale-100",
              ].join(" ")}
              fetchPriority={i === 0 ? "high" : "auto"}
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-[#0f172a]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_10%,rgba(255,255,255,0.18),transparent_60%)]" />
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-sky-500/20 blur-3xl" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-white/75 font-extrabold tracking-widest text-xs uppercase">
              Clinic Appointment Booking Platform
            </p>
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <span className="px-3 py-1 rounded-full bg-white/10 text-white/85 border border-white/10">
                Services: {servicesCount}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-200 border border-emerald-300/20">
                Status: Live
              </span>
            </div>
          </div>

          <div className="mt-7 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-black leading-tight text-white">
                {slide.title}
              </h1>
              <p className="text-white/80 mt-4 leading-7 max-w-xl">
                {slide.subtitle}
              </p>

              <ul className="mt-5 space-y-2 text-white/85 text-sm">
                {slide.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-white/75 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Search */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <div className="flex-1 bg-white/95 rounded-2xl border border-white/10 overflow-hidden flex items-center px-4 shadow-sm focus-within:ring-2 focus-within:ring-white/40 transition">
                  <BiSearch className="text-[#0f172a]/50" size={20} />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search services (e.g., Dental, Counseling)..."
                    className="w-full h-12 outline-none px-3 text-[#0f172a] bg-transparent placeholder:text-[#0f172a]/40"
                  />
                </div>

                <button
                  type="button"
                  onClick={onSearch}
                  className="h-12 px-6 rounded-2xl bg-white text-[#0f172a] font-black shadow-sm hover:shadow-md hover:bg-white/95 active:scale-[0.99] transition"
                >
                  Search
                </button>
              </div>

              {/* CTAs */}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="h-12 px-6 rounded-2xl bg-sky-500 text-white font-black flex items-center justify-center hover:opacity-95 transition"
                >
                  Browse Services
                </Link>
                <Link
                  to="/my-appointments"
                  className="h-12 px-6 rounded-2xl bg-white/10 text-white font-black flex items-center justify-center border border-white/15 hover:bg-white/15 transition"
                >
                  My Appointments
                </Link>
              </div>

              {/* Slider controls */}
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setIdx((i) => (i - 1 + slides.length) % slides.length)
                  }
                  className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 text-white flex items-center justify-center hover:bg-white/15 transition"
                  aria-label="Previous slide"
                >
                  <BiChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % slides.length)}
                  className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 text-white flex items-center justify-center hover:bg-white/15 transition"
                  aria-label="Next slide"
                >
                  <BiChevronRight size={22} />
                </button>

                <div className="flex items-center gap-2 ml-1">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIdx(i)}
                      className={`h-2.5 rounded-full transition-all ${
                        i === idx ? "w-8 bg-white" : "w-2.5 bg-white/35"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <StatCard label="Available services" value={servicesCount} />
              <StatCard label="Current highlight" value={slide.badge} />

              <Feature
                icon={<BiCalendarCheck size={22} />}
                title="Quick booking"
                desc="Pick a service, choose a date & time slot, then confirm."
              />
              <Feature
                icon={<BiShieldQuarter size={22} />}
                title="Private & secure"
                desc="Protected login with role-based admin management."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------- PAGE ----------------
export default function LandingPage() {
  const [services, setServices] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(import.meta.env.VITE_API_URL + "/services")
      .then((res) => {
        const data = res.data;
        const list = Array.isArray(data) ? data : data?.services || [];
        setServices(list.filter((x) => x?.isVisible !== false));
      })
      .catch(() => setServices([]));
  }, []);

  const popular = useMemo(() => services.slice(0, 6), [services]);

  const categories = useMemo(() => {
    const set = new Set();
    services.forEach((s) => s?.category && set.add(s.category));
    return Array.from(set).slice(0, 10);
  }, [services]);

  // ✅ Updated slides: uses images from src/assets
  const slides = useMemo(
    () => [
      {
        image: hero1,
        title: "Book appointments faster—without phone calls.",
        subtitle:
          "Find a service, view details, and reserve a slot in a few clicks.",
        bullets: [
          "Search services by category or name",
          "See details & availability",
          "Instant confirmation",
        ],
        badge: "Fast booking",
      },
      {
        image: hero2,
        title: "Safer scheduling with secure access & admin control.",
        subtitle: "Your account stays protected with role-based controls.",
        bullets: [
          "Role-based admin access",
          "Visible services only",
          "Easy service management",
        ],
        badge: "Secure",
      },
      {
        image: hero3,
        title: "Stay on track with your upcoming appointments.",
        subtitle: "View and manage reservations so you never miss a schedule.",
        bullets: [
          "Upcoming bookings anytime",
          "Quick access to history",
          "Mobile-friendly design",
        ],
        badge: "Organized",
      },
      {
        image: hero4,
        title: "Get help instantly with our smart assistant.",
        subtitle: "Ask questions and get guidance while booking your appointment.",
        bullets: ["Instant answers", "Booking guidance", "Works on mobile"],
        badge: "Support",
      },
    ],
    []
  );

  const onSearch = () => {
    navigate(`/services${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  };

  return (
    <div className="min-h-screen">
      <HeroSlider
        servicesCount={services.length}
        q={q}
        setQ={setQ}
        slides={slides}
        onSearch={onSearch}
      />

      {/* ✅ BELOW PART BACKGROUND COLOR */}
      <div className="bg-[#f0f1f2]">
        {/* Explore by category */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="rounded-3xl bg-white border border-[#0f172a]/10 p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-[#0f172a]">
                  Explore by category
                </h2>
                <p className="text-[#0f172a]/60 mt-1 text-sm">
                  Jump straight to the services you need.
                </p>
              </div>
              <Link
                to="/services"
                className="text-sky-600 font-extrabold hover:underline"
              >
                Browse all →
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {categories.length ? (
                categories.map((c) => (
                  <Link
                    key={c}
                    to={`/services?category=${encodeURIComponent(c)}`}
                    className="px-3 py-2 rounded-2xl bg-slate-100 text-[#0f172a] font-bold text-sm hover:bg-slate-200 transition"
                  >
                    {c}
                  </Link>
                ))
              ) : (
                <p className="text-sm text-[#0f172a]/60">
                  Categories will appear when services are loaded.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Popular services */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="flex items-end justify-between gap-6 mb-6">
            <div>
              <h2 className="text-2xl lg:text-3xl font-black text-[#0f172a]">
                Popular Services
              </h2>
              <p className="text-[#0f172a]/60 mt-2">
                Start with the most booked services.
              </p>
            </div>

            <Link
              to="/services"
              className="text-sky-600 font-extrabold hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popular.map((s) => (
              <ServiceMini key={s.serviceId || s._id} s={s} />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="mb-6">
            <h2 className="text-2xl lg:text-3xl font-black text-[#0f172a]">
              How it works
            </h2>
            <p className="text-[#0f172a]/60 mt-2">
              Three steps to confirm your appointment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <StepCard
              icon={<BiSearch size={22} />}
              title="1) Find a service"
              desc="Search by name or browse categories to view available services."
            />
            <StepCard
              icon={<BiTimeFive size={22} />}
              title="2) Choose a slot"
              desc="Select a date and time that fits your schedule."
            />
            <StepCard
              icon={<BiUserCheck size={22} />}
              title="3) Confirm"
              desc="Review details and confirm your booking—done."
            />
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="mb-6">
            <h2 className="text-2xl lg:text-3xl font-black text-[#0f172a]">
              What users say
            </h2>
            <p className="text-[#0f172a]/60 mt-2">
              A smoother way to schedule clinic visits.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <TestimonialCard
              name="Ayesha K."
              role="Patient"
              text="I booked a dental checkup in under two minutes. Super clean and easy."
            />
            <TestimonialCard
              name="Dr. Rahman"
              role="Clinic Admin"
              text="Service management is simple, and patients find slots without calling our front desk."
            />
            <TestimonialCard
              name="Imran S."
              role="Patient"
              text="The appointment page keeps everything organized—no more missed times."
            />
          </div>
        </section>

        {/* FAQ + Support */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white border border-[#0f172a]/10 p-6 shadow-sm">
              <h3 className="text-xl font-black text-[#0f172a]">Need help?</h3>
              <p className="text-[#0f172a]/60 mt-1">
                Contact support for service details and booking assistance.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="h-11 px-5 rounded-2xl"
                  style={{ background: BRAND, color: "white" }}
                >
                  <span className="h-full flex items-center justify-center font-black">
                    Contact Support
                  </span>
                </Link>

                <Link
                  to="/services"
                  className="h-11 px-5 rounded-2xl bg-slate-100 text-[#0f172a] font-black flex items-center justify-center hover:bg-slate-200 transition"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <FAQItem
                q="Do I need an account to book?"
                a="If your platform requires login, you’ll be prompted to sign in before confirming the appointment."
              />
              <FAQItem
                q="Can I see all my bookings?"
                a="Yes—go to “My Appointments” to view your upcoming reservations."
              />
              <FAQItem
                q="Why can’t I find a service?"
                a="Some services may be hidden by admins (not visible), or may be unavailable at the moment."
              />
            </div>
          </div>

          <footer className="mt-12 pt-8 border-t border-[#0f172a]/10 text-sm text-[#0f172a]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p>
              © {new Date().getFullYear()} Appointment Booking. All rights
              reserved.
            </p>
            <div className="flex gap-4">
              <Link to="/services" className="hover:underline">
                Services
              </Link>
              <Link to="/contact" className="hover:underline">
                Contact
              </Link>
              <Link to="/my-appointments" className="hover:underline">
                My Appointments
              </Link>
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}