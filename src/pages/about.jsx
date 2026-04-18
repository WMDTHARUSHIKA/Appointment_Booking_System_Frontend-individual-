import { Link } from "react-router-dom";
import { BiCalendarCheck, BiSupport, BiShieldQuarter } from "react-icons/bi";

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="rounded-2xl bg-white border border-secondary/10 p-6 shadow-sm hover:shadow-md transition">
      <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4 border border-secondary/10">
        {icon}
      </div>
      <h3 className="text-secondary font-black text-lg">{title}</h3>
      <p className="text-secondary/70 mt-2 leading-7 text-sm">{desc}</p>
    </div>
  );
}

function Step({ no, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-secondary text-white font-black flex items-center justify-center shrink-0">
        {no}
      </div>
      <div>
        <h4 className="text-secondary font-black">{title}</h4>
        <p className="text-secondary/70 text-sm mt-1 leading-6">{desc}</p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="w-full min-h-[calc(100vh-100px)] bg-accent">
      {/* Top banner */}
      <section className="bg-secondary text-white border-b border-secondary/20">
        <div className="max-w-6xl mx-auto px-4 py-12 lg:py-16">
          <p className="text-white/80 font-black uppercase tracking-wider text-xs">
            About
          </p>

          <h1 className="text-3xl lg:text-5xl font-black mt-3 leading-tight">
            Appointment Booking System
          </h1>

          <p className="text-white/80 mt-4 max-w-3xl leading-8">
            A clinic-style booking platform where users browse services, view details, and book
            time slots. Admin manages services, users, and booking statuses.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="h-[48px] px-6 rounded-2xl bg-white text-secondary font-black flex items-center justify-center hover:bg-white/90 transition"
            >
              Browse Services
            </Link>

            <Link
              to="/contact"
              className="h-[48px] px-6 rounded-2xl bg-secondary/0 border border-white/30 text-white font-black flex items-center justify-center hover:bg-white hover:text-secondary transition"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Steps / explanation */}
          <div className="rounded-2xl bg-white border border-secondary/10 shadow-sm p-7">
            <h2 className="text-2xl font-black text-secondary">How it works</h2>
            <p className="text-secondary/70 mt-3 leading-7">
              The system is designed to reduce waiting time and improve scheduling clarity.
            </p>

            <div className="mt-6 space-y-5">
              <Step
                no="1"
                title="Explore Services"
                desc="Browse services, filter by category/fee, and view full details."
              />
              <Step
                no="2"
                title="Book a Time Slot"
                desc="Select a date and a time slot, then confirm your booking."
              />
              <Step
                no="3"
                title="Track Status"
                desc="Monitor booking status updates like Pending, Confirmed, Completed or Cancelled."
              />
            </div>

            <div className="mt-8 rounded-2xl bg-accent border border-secondary/10 p-5">
              <h3 className="text-secondary font-black">Admin capabilities</h3>
              <ul className="mt-3 space-y-2 text-secondary/75 text-sm">
                <li>• Add / update / delete services</li>
                <li>• View all bookings and update booking status</li>
                <li>• Block/unblock users and manage roles</li>
              </ul>
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            <FeatureCard
              icon={<BiCalendarCheck size={24} />}
              title="Easy Booking"
              desc="Choose a service, pick date and time slot, confirm within minutes."
            />
            <FeatureCard
              icon={<BiShieldQuarter size={24} />}
              title="Secure Access"
              desc="Login-based access with role-based admin controls."
            />
            <FeatureCard
              icon={<BiSupport size={24} />}
              title="Clear Updates"
              desc="Booking statuses keep users informed at every step."
            />

            <div className="rounded-2xl bg-white border border-secondary/10 p-6 shadow-sm flex flex-col">
              <h3 className="text-secondary font-black text-lg">Ready to book?</h3>
              <p className="text-secondary/70 mt-2 leading-7 text-sm">
                Start by exploring available services.
              </p>
              <Link
                to="/services"
                className="mt-4 h-[44px] px-5 rounded-2xl bg-secondary text-white font-black flex items-center justify-center hover:opacity-90 transition"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="rounded-2xl bg-white border border-secondary/10 shadow-sm p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black text-secondary">
              Book smarter, not harder
            </h2>
            <p className="text-secondary/70 mt-2 leading-7">
              Find a service and schedule an appointment with clear status updates.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/services"
              className="h-[48px] px-6 rounded-2xl bg-secondary text-white font-black flex items-center justify-center hover:opacity-90 transition"
            >
              Browse Services
            </Link>
            <Link
              to="/my-appointments"
              className="h-[48px] px-6 rounded-2xl bg-white border border-secondary/20 text-secondary font-black flex items-center justify-center hover:bg-accent transition"
            >
              My Appointments
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}