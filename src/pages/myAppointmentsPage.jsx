import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import { getFormattedDate } from "../utils/dateFormat";
import { getFormattedPrice } from "../utils/feeFormat";
import LoadingAnimation from "../components/loadingAnimation";
import CustomerViewBookingInfoModal from "../components/CustomerViewBookingInfoModal";

const BRAND = "#0f172a";

export default function MyAppointmentsPage() {
  const [bookings, setBookings] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoading(true);

    axios
      .get(`${import.meta.env.VITE_API_URL}/bookings/${pageSize}/${pageNumber}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setBookings(res.data.bookings || []);
        setTotalPages(res.data.totalPages || 0);
      })
      .catch(() => toast.error("Failed to load appointments"))
      .finally(() => setLoading(false));
  }, [pageNumber, pageSize]);

  const getTotal = (b) => Number(b?.totalFee ?? b?.total ?? 0);

  const statusChip = (status) => {
    const s = String(status || "").toLowerCase();
    if (s.includes("confirm"))
      return "bg-sky-500/10 text-sky-700 border-sky-500/15";
    if (s.includes("cancel") || s.includes("reject"))
      return "bg-rose-500/10 text-rose-700 border-rose-500/15";
    if (s.includes("complete"))
      return "bg-emerald-500/10 text-emerald-700 border-emerald-500/15";
    return "bg-amber-500/10 text-amber-800 border-amber-500/15";
  };

  const summary = useMemo(() => {
    const total = bookings.length;
    const confirmed = bookings.filter((b) =>
      String(b?.status || "").toLowerCase().includes("confirm")
    ).length;
    const completed = bookings.filter((b) =>
      String(b?.status || "").toLowerCase().includes("complete")
    ).length;
    return { total, confirmed, completed };
  }, [bookings]);

  return (
    <div className="min-h-[calc(100vh-84px)] bg-slate-50">
      {/* Top band */}
      <div className="w-full border-b border-white/10" style={{ background: BRAND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-white/70 text-xs font-extrabold tracking-[0.18em] uppercase">
            Appointments
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-white mt-2">
            My Appointments
          </h1>
          <p className="text-white/75 mt-3 leading-7 max-w-2xl">
            Track and review your bookings.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="px-4 py-2 rounded-2xl bg-white/10 border border-white/10 text-white/85 text-sm font-extrabold">
              Loaded: {loading ? "…" : summary.total}
            </span>
            <span className="px-4 py-2 rounded-2xl bg-sky-400/15 border border-sky-300/20 text-sky-100 text-sm font-extrabold">
              Confirmed: {loading ? "…" : summary.confirmed}
            </span>
            <span className="px-4 py-2 rounded-2xl bg-emerald-400/15 border border-emerald-300/20 text-emerald-100 text-sm font-extrabold">
              Completed: {loading ? "…" : summary.completed}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="w-full py-16 flex justify-center">
            <LoadingAnimation />
          </div>
        ) : (
          <div className="rounded-3xl bg-white/90 backdrop-blur border border-[#0f172a]/10 shadow-sm overflow-hidden">
            {/* Table */}
            <div className="overflow-auto">
              <table className="min-w-[1000px] w-full text-sm">
                <thead className="sticky top-0 z-10">
                  <tr className="border-b border-[#0f172a]/10 bg-slate-50">
                    <th className="px-5 py-4 text-left text-[11px] font-black uppercase tracking-wider text-[#0f172a]/60">
                      Booking ID
                    </th>
                    <th className="px-5 py-4 text-left text-[11px] font-black uppercase tracking-wider text-[#0f172a]/60">
                      Date
                    </th>
                    <th className="px-5 py-4 text-left text-[11px] font-black uppercase tracking-wider text-[#0f172a]/60">
                      Time Slot
                    </th>
                    <th className="px-5 py-4 text-right text-[11px] font-black uppercase tracking-wider text-[#0f172a]/60">
                      Total
                    </th>
                    <th className="px-5 py-4 text-center text-[11px] font-black uppercase tracking-wider text-[#0f172a]/60">
                      Status
                    </th>
                    <th className="px-5 py-4 text-center text-[11px] font-black uppercase tracking-wider text-[#0f172a]/60">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((b, idx) => (
                    <tr
                      key={b.bookingId || idx}
                      className={[
                        "border-b border-[#0f172a]/10",
                        idx % 2 === 0 ? "bg-white" : "bg-slate-50/60",
                      ].join(" ")}
                    >
                      <td className="px-5 py-4 font-extrabold text-[#0f172a]">
                        {b.bookingId}
                      </td>
                      <td className="px-5 py-4 text-[#0f172a]/70 font-semibold">
                        {getFormattedDate(b.appointmentDate || b.date)}
                      </td>
                      <td className="px-5 py-4 text-[#0f172a]/70 font-semibold">
                        {b.timeSlot || "—"}
                      </td>
                      <td className="px-5 py-4 text-right font-black text-emerald-700">
                        {getFormattedPrice(getTotal(b))}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full border text-xs font-black ${statusChip(
                            b.status
                          )}`}
                        >
                          {b.status || "Pending"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <CustomerViewBookingInfoModal booking={b} />
                      </td>
                    </tr>
                  ))}

                  {bookings.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center text-[#0f172a]/60"
                      >
                        <div className="max-w-md mx-auto">
                          <p className="text-[#0f172a] font-black text-lg">
                            No appointments found
                          </p>
                          <p className="mt-2 text-sm">
                            When you book a service, it will appear here.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-[#0f172a]/10 flex items-center justify-between gap-3 flex-wrap bg-white">
              <div className="text-sm text-[#0f172a]/60 font-semibold">
                Page <span className="font-black text-[#0f172a]">{pageNumber}</span>{" "}
                of <span className="font-black text-[#0f172a]">{totalPages}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="h-10 px-4 rounded-2xl bg-white border border-[#0f172a]/15 text-[#0f172a] font-black disabled:opacity-50 hover:bg-slate-50 transition"
                  disabled={pageNumber <= 1}
                  onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                >
                  Prev
                </button>

                <button
                  className="h-10 px-4 rounded-2xl text-white font-black disabled:opacity-50 hover:opacity-95 transition"
                  style={{ background: BRAND }}
                  disabled={pageNumber >= totalPages}
                  onClick={() => setPageNumber((p) => p + 1)}
                >
                  Next
                </button>

                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(parseInt(e.target.value, 10));
                    setPageNumber(1);
                  }}
                  className="h-10 rounded-2xl border border-[#0f172a]/15 px-3 outline-none bg-white font-bold text-[#0f172a] focus:ring-2 focus:ring-sky-500/25"
                >
                  <option value={10}>10 / page</option>
                  <option value={20}>20 / page</option>
                  <option value={50}>50 / page</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}