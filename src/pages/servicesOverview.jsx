import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import LoadingAnimation from "../components/loadingAnimation";
import BannerSlideShow from "../components/bannerSlideShow";
import { getFormattedPrice } from "../utils/feeFormat";
import { addToCart } from "../utils/bookingCart";

export default function ServicesOverview() {
  const { serviceId } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    axios
      .get(import.meta.env.VITE_API_URL + "/services/" + serviceId)
      .then((res) => setService(res.data))
      .catch(() => toast.error("Failed to load service"));
  }, [serviceId]);

  const bookingItem = useMemo(() => {
    if (!service) return [];
    return [
      {
        service: {
          serviceId: service.serviceId,
          name: service.name,
          fee: service.fee ?? service.price ?? 0,
          labelledFee: service.labelledFee ?? service.labelledPrice ?? 0,
          images: service.images || [],
          image: service.images?.[0] || "",
          category: service.category || "",
          provider: service.provider || "",
          durationMinutes: service.durationMinutes || 30,
        },
        qty: 1,
      },
    ];
  }, [service]);

  function handleAddToCart() {
    if (!service) return;
    addToCart(service, 1);
    toast.success("Added to appointment cart");
  }

  if (!service) {
    return (
      <div className="w-full min-h-[calc(100vh-100px)] bg-accent flex justify-center items-center">
        <LoadingAnimation />
      </div>
    );
  }

  const fee = service.fee ?? service.price ?? 0;
  const labelledFee = service.labelledFee ?? service.labelledPrice ?? 0;

  return (
    <div className="min-h-[calc(100vh-100px)] bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-primary/10 shadow-sm p-5">
            <BannerSlideShow images={service.images || []} />
          </div>

          <div className="rounded-2xl bg-white border border-primary/10 shadow-sm p-6">
            <p className="text-sm font-extrabold text-secondary">
              {service.category || "Service"}
            </p>

            <h1 className="text-3xl font-black text-primary mt-2">
              {service.name}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              {service.provider && (
                <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold">
                  Provider: {service.provider}
                </span>
              )}
              {service.durationMinutes && (
                <span className="px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-bold">
                  {service.durationMinutes} min
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-bold">
                ID: {service.serviceId}
              </span>
            </div>

            <div className="mt-6">
              <div className="text-3xl font-black text-primary">
                {getFormattedPrice(fee)}
              </div>
              {Number(labelledFee) > Number(fee) && (
                <div className="text-primary/40 line-through mt-1">
                  {getFormattedPrice(labelledFee)}
                </div>
              )}
            </div>

            <p className="mt-6 text-primary/70 leading-7">
              {service.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={handleAddToCart}
                className="h-12 px-6 rounded-2xl bg-white border border-primary/15 text-primary font-black hover:bg-accent transition"
              >
                Add to Cart
              </button>

              <Link
                to="/book-appointment"
                state={bookingItem}
                className="h-12 px-6 rounded-2xl bg-secondary text-white font-black flex items-center justify-center hover:opacity-90 transition"
              >
                Book Now
              </Link>
            </div>

            <div className="mt-7 rounded-2xl bg-accent border border-primary/10 p-5">
              <p className="font-black text-primary">What to expect</p>
              <ul className="mt-2 text-sm text-primary/70 space-y-1 leading-6">
                <li>• Select date and available time slot</li>
                <li>• Receive booking status updates</li>
                <li>• Admin can confirm/cancel/complete bookings</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}