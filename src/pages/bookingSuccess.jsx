import { Link, useLocation } from "react-router-dom";
import { BiCalendarCheck, BiHomeAlt2 } from "react-icons/bi";

export default function BookingSuccessPage() {
  const location = useLocation();
  const bookingId = location.state?.bookingId || "";

  return (
    <div className="min-h-[calc(100vh-100px)] bg-accent px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-[720px] bg-white border border-primary/10 rounded-2xl shadow-sm overflow-hidden">
        {/* Top banner */}
        <div className="p-8 bg-secondary text-white">
          <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center text-3xl font-black">
            ✓
          </div>

          <h1 className="text-3xl sm:text-4xl font-black mt-5">Booking Confirmed</h1>
          <p className="text-white/80 mt-3 leading-7 max-w-2xl">
            Your appointment booking has been saved successfully. You can track updates and status in
            <b> My Appointments</b>.
          </p>
        </div>

        {/* Content */}
        <div className="p-8">
          {bookingId ? (
            <div className="rounded-2xl bg-accent border border-primary/10 p-5">
              <p className="text-sm text-primary/60 font-semibold">Booking ID</p>
              <p className="text-2xl font-black text-secondary mt-1">{bookingId}</p>
            </div>
          ) : (
            <div className="rounded-2xl bg-accent border border-primary/10 p-5">
              <p className="text-primary/70 font-semibold">
                Booking saved. (Booking ID not available)
              </p>
            </div>
          )}

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <Link
              to="/my-appointments"
              className="h-12 rounded-xl bg-secondary text-white font-black flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <BiCalendarCheck size={20} />
              My Appointments
            </Link>

            <Link
              to="/services"
              className="h-12 rounded-xl bg-white border border-primary/15 text-primary font-black flex items-center justify-center gap-2 hover:bg-accent transition"
            >
              <BiHomeAlt2 size={20} />
              Browse Services
            </Link>
          </div>

          <p className="mt-6 text-xs text-primary/55 leading-6">
            Tip: If your booking is <b>Pending</b>, an admin will confirm it soon. Check “My Appointments”
            for updates.
          </p>
        </div>
      </div>
    </div>
  );
}