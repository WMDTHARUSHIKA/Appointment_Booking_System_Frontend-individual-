import { useMemo, useState } from "react";
import { getCart, addToCart, getCartTotal } from "../utils/bookingCart";
import { BiMinus, BiPlus } from "react-icons/bi";
import { getFormattedPrice } from "../utils/feeFormat";
import { Link } from "react-router-dom";

function QtyControl({ value, onMinus, onPlus }) {
  return (
    <div className="inline-flex items-center rounded-xl border border-primary/15 overflow-hidden bg-accent">
      <button
        type="button"
        onClick={onMinus}
        className="w-11 h-10 flex items-center justify-center text-primary hover:bg-primary hover:text-accent transition"
        aria-label="Decrease quantity"
      >
        <BiMinus />
      </button>

      <span className="w-12 h-10 flex items-center justify-center font-black text-primary">
        {value}
      </span>

      <button
        type="button"
        onClick={onPlus}
        className="w-11 h-10 flex items-center justify-center text-primary hover:bg-primary hover:text-accent transition"
        aria-label="Increase quantity"
      >
        <BiPlus />
      </button>
    </div>
  );
}

export default function AppointmentCart() {
  const [cart, setCart] = useState(getCart());

  const safeCart = useMemo(() => (Array.isArray(cart) ? cart : []), [cart]);

  function getServiceImage(service) {
    return service?.image || service?.images?.[0] || "/images/default-service.png";
  }

  function getBookingCartState() {
    return safeCart.map((item) => {
      const svc = item.service || item.product || item;
      return {
        service: {
          serviceId: svc.serviceId || svc.productId,
          name: svc.name,
          fee: svc.fee ?? svc.price ?? 0,
          labelledFee: svc.labelledFee ?? svc.labelledPrice ?? 0,
          image: getServiceImage(svc),
          images: svc.images || [],
          provider: svc.provider || "",
          durationMinutes: svc.durationMinutes || 30,
          category: svc.category || "",
        },
        qty: item.qty ?? 1,
      };
    });
  }

  const totalQty = useMemo(
    () => safeCart.reduce((sum, item) => sum + Number(item?.qty || 0), 0),
    [safeCart]
  );

  const total = useMemo(() => getCartTotal(safeCart), [safeCart]);

  return (
    <div className="min-h-[calc(100vh-100px)] bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-primary">Appointment Cart</h1>
            <p className="text-primary/60 mt-2">
              Review selected services before booking your time slot.
            </p>
          </div>

          <Link
            to="/services"
            className="h-11 px-5 rounded-xl bg-white border border-primary/15 text-primary font-black inline-flex items-center justify-center hover:bg-accent transition w-fit"
          >
            + Add more services
          </Link>
        </div>

        {safeCart.length === 0 ? (
          <div className="bg-white border border-primary/10 rounded-2xl p-10 text-center shadow-sm">
            <p className="text-primary/70 font-semibold">Your appointment cart is empty.</p>
            <Link
              to="/services"
              className="inline-flex mt-5 h-11 px-5 rounded-xl bg-secondary text-white font-black items-center justify-center hover:opacity-90 transition"
            >
              Browse Services
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
            {/* Items */}
            <div className="grid gap-4">
              {safeCart.map((cartItem, index) => {
                const svc = cartItem.service || cartItem.product || cartItem;
                const fee = Number(svc?.fee ?? svc?.price ?? 0);
                const lineTotal = fee * Number(cartItem?.qty || 1);

                return (
                  <div
                    key={svc?.serviceId || svc?.productId || index}
                    className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row gap-5">
                      <img
                        src={getServiceImage(svc)}
                        alt={svc?.name || "Service"}
                        className="w-full sm:w-[180px] h-[140px] rounded-2xl object-cover border border-primary/10 bg-accent"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-black text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                            {svc?.category || "Service"}
                          </span>

                          {svc?.durationMinutes ? (
                            <span className="text-xs font-black text-primary/70 bg-accent px-3 py-1 rounded-full border border-primary/10">
                              {svc.durationMinutes} min
                            </span>
                          ) : null}
                        </div>

                        <h3 className="text-xl font-black text-primary mt-3 line-clamp-2">
                          {svc?.name}
                        </h3>

                        <p className="text-primary/60 text-sm mt-1">
                          {svc?.provider ? `Provider: ${svc.provider}` : "—"}
                        </p>

                        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <QtyControl
                            value={cartItem.qty}
                            onMinus={() => {
                              addToCart(svc, -1);
                              setCart(getCart());
                            }}
                            onPlus={() => {
                              addToCart(svc, 1);
                              setCart(getCart());
                            }}
                          />

                          <div className="sm:text-right">
                            <p className="text-sm text-primary/60">Fee</p>
                            <p className="text-lg font-black text-primary">
                              {getFormattedPrice(fee)}
                            </p>
                            <p className="text-2xl font-black text-secondary">
                              {getFormattedPrice(lineTotal)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <aside className="bg-white border border-primary/10 rounded-2xl shadow-sm p-6 sticky top-[96px]">
              <h2 className="text-lg font-black text-primary">Summary</h2>

              <div className="mt-4 rounded-xl bg-accent border border-primary/10 p-4">
                <div className="flex items-center justify-between text-primary/70 text-sm font-semibold">
                  <span>Total items</span>
                  <span className="text-primary font-black">{totalQty}</span>
                </div>

                <div className="mt-3 flex items-center justify-between text-primary/70 text-sm font-semibold">
                  <span>Total fee</span>
                  <span className="text-secondary font-black text-lg">
                    {getFormattedPrice(total)}
                  </span>
                </div>
              </div>

              <Link
                to="/book-appointment"
                state={getBookingCartState()}
                className="mt-5 h-12 w-full rounded-xl bg-secondary text-white font-black flex items-center justify-center hover:opacity-90 transition"
              >
                Continue to Booking
              </Link>

              <Link
                to="/services"
                className="mt-3 h-11 w-full rounded-xl bg-white border border-primary/15 text-primary font-black flex items-center justify-center hover:bg-accent transition"
              >
                Browse Services
              </Link>

              <p className="mt-4 text-xs text-primary/55 leading-5">
                Next: choose your appointment date and time slot, then confirm the booking.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}