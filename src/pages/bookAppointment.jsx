import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getFormattedPrice } from "../utils/feeFormat";
import BookingDetailsModal from "../components/BookingDetailsModal";

export default function BookAppointment() {
  const location = useLocation();
  const navigate = useNavigate();
  const [cart] = useState(() => location.state || []);

  useEffect(() => {
    if (!location.state || !Array.isArray(location.state) || location.state.length === 0) {
      navigate("/services");
    }
  }, [location.state, navigate]);

  const safeCart = useMemo(() => (Array.isArray(cart) ? cart : []), [cart]);

  const totalQty = useMemo(
    () => safeCart.reduce((sum, item) => sum + Number(item?.qty || 1), 0),
    [safeCart]
  );

  const total = useMemo(() => {
    return safeCart.reduce((sum, item) => {
      const s = item.service || item.product || item;
      const fee = Number(s?.fee ?? s?.price ?? 0);
      return sum + fee * Number(item?.qty || 1);
    }, 0);
  }, [safeCart]);

  const getServiceImage = (svc) =>
    svc?.image || svc?.images?.[0] || "/images/default-service.png";

  return (
    <div className="min-h-[calc(100vh-100px)] bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <p className="text-secondary font-black text-sm">Booking</p>
            <h1 className="text-3xl font-black text-primary mt-1">Confirm Appointment</h1>
            <p className="text-primary/60 mt-2">
              Review your selected services, then choose appointment date & time.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/appointment-cart"
              className="h-11 px-5 rounded-xl bg-white border border-primary/15 text-primary font-black inline-flex items-center justify-center hover:bg-accent transition"
            >
              Back to Cart
            </Link>
            <Link
              to="/services"
              className="h-11 px-5 rounded-xl bg-white border border-primary/15 text-primary font-black inline-flex items-center justify-center hover:bg-accent transition"
            >
              Browse Services
            </Link>
          </div>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
          {/* Left: Selected services */}
          <section className="bg-white border border-primary/10 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-primary/10 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-primary">Selected Services</h2>
                <p className="text-sm text-primary/60 mt-1">
                  {totalQty} item(s) in this booking
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm text-primary/60">Total</p>
                <p className="text-xl font-black text-secondary">
                  {getFormattedPrice(total)}
                </p>
              </div>
            </div>

            <div className="p-5 grid gap-4">
              {safeCart.map((item, idx) => {
                const svc = item.service || item.product || item;
                const qty = Number(item?.qty || 1);
                const fee = Number(svc?.fee ?? svc?.price ?? 0);
                const lineTotal = fee * qty;

                return (
                  <div
                    key={svc?.serviceId || svc?.productId || idx}
                    className="rounded-2xl border border-primary/10 p-4 hover:shadow-sm transition flex flex-col sm:flex-row gap-4"
                  >
                    <img
                      src={getServiceImage(svc)}
                      alt={svc?.name || "Service"}
                      className="w-full sm:w-[160px] h-[120px] rounded-2xl object-cover border border-primary/10 bg-accent"
                    />

                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-black text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                            {svc?.category || "Service"}
                          </span>

                          {svc?.durationMinutes ? (
                            <span className="text-xs font-black text-primary/70 bg-accent px-3 py-1 rounded-full border border-primary/10">
                              {svc.durationMinutes} min
                            </span>
                          ) : null}

                          <span className="text-xs font-black text-primary/70 bg-accent px-3 py-1 rounded-full border border-primary/10">
                            Qty: {qty}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg font-black text-primary line-clamp-2">
                          {svc?.name}
                        </h3>

                        <p className="text-sm text-primary/60 mt-1">
                          {svc?.provider ? `Provider: ${svc.provider}` : "—"}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-sm text-primary/60">Fee</p>
                        <p className="font-black text-primary">
                          {getFormattedPrice(fee)}
                        </p>
                        <p className="text-lg font-black text-secondary mt-1">
                          {getFormattedPrice(lineTotal)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {safeCart.length === 0 && (
                <div className="py-10 text-center text-primary/60">
                  No services selected.
                </div>
              )}
            </div>
          </section>

          {/* Right: Summary + Book */}
          <aside className="bg-white border border-primary/10 rounded-2xl shadow-sm p-6 sticky top-[96px]">
            <h2 className="text-lg font-black text-primary">Booking Summary</h2>

            <div className="mt-4 rounded-xl bg-accent border border-primary/10 p-4">
              <div className="flex items-center justify-between text-sm font-semibold text-primary/70">
                <span>Total items</span>
                <span className="text-primary font-black">{totalQty}</span>
              </div>

              <div className="mt-3 flex items-center justify-between text-sm font-semibold text-primary/70">
                <span>Total amount</span>
                <span className="text-secondary font-black text-lg">
                  {getFormattedPrice(total)}
                </span>
              </div>
            </div>

            {/* This modal should collect date + time slot and POST booking */}
            <div className="mt-5">
              <BookingDetailsModal cart={safeCart} />
            </div>

            <p className="mt-4 text-xs text-primary/55 leading-5">
              Next step: choose appointment date & time slot and confirm. You will be able to
              track status in “My Appointments”.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}