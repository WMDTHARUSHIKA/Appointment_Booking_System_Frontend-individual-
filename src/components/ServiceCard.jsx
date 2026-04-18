import { Link } from "react-router-dom";
import { getFormattedPrice } from "../utils/feeFormat";

export default function ServiceCard({ service }) {
  const img = service?.images?.[0] || "/images/default-service.png";
  const fee = Number(service?.fee ?? service?.price ?? 0);

  return (
    <Link
      to={`/services/${service.serviceId}`}
      className="rounded-2xl bg-white border border-secondary/10 shadow-sm hover:shadow-md transition overflow-hidden"
    >
      <div className="h-[170px] bg-accent border-b border-secondary/10">
        <img
          src={img}
          alt={service?.name || "Service"}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-black text-secondary bg-primary/25 px-3 py-1 rounded-full">
            {service?.category || "Service"}
          </span>
          {service?.durationMinutes ? (
            <span className="text-xs font-black text-secondary/70">
              {service.durationMinutes} min
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-secondary font-black text-lg leading-6 line-clamp-2">
          {service?.name}
        </h3>

        <p className="text-secondary/60 text-sm mt-2 line-clamp-1">
          {service?.provider ? `Provider: ${service.provider}` : "Quick booking available"}
        </p>

        <div className="mt-4 text-secondary font-black text-xl">
          {getFormattedPrice(fee)}
        </div>

        <div className="mt-4 h-11 rounded-xl bg-secondary text-white font-black flex items-center justify-center">
          View & Book
        </div>
      </div>
    </Link>
  );
}