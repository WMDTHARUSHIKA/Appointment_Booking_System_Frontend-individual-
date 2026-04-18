import { Link } from "react-router-dom";

export default function Footer() {
  const link = "text-white/80 hover:text-white transition font-semibold";

  return (
    <footer className="bg-secondary text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="font-black text-lg">Clinic Booking</div>
            <p className="text-white/70 text-sm mt-3 leading-6">
              Book appointments quickly with clear status updates.
            </p>
          </div>

          <div>
            <div className="text-sm font-black tracking-wide">PAGES</div>
            <div className="mt-3 flex flex-col gap-2">
              <Link className={link} to="/services">Services</Link>
              <Link className={link} to="/my-appointments">My Appointments</Link>
              <Link className={link} to="/appointment-cart">Appointment Cart</Link>
            </div>
          </div>

          <div>
            <div className="text-sm font-black tracking-wide">INFO</div>
            <div className="mt-3 flex flex-col gap-2">
              <Link className={link} to="/about">About</Link>
              <Link className={link} to="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <div className="text-sm font-black tracking-wide">SUPPORT</div>
            <p className="text-white/70 text-sm mt-3">
              Email: support@example.com
            </p>
            <p className="text-white/70 text-sm mt-2">
              Phone: +94 70 000 0000
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-xs text-white/60">
          © {new Date().getFullYear()} Clinic Booking System. All rights reserved.
        </div>
      </div>
    </footer>
  );
}