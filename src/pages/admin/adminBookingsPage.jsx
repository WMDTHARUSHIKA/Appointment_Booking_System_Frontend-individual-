import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import LoadingAnimation from "../../components/loadingAnimation";
import { getFormattedDate } from "../../utils/dateFormat";
import ViewBookingInfoModal from "../../components/ViewBookingInfoModal";
import AdminBookingModal from "../../components/AdminBookingModal";

const STATUS_OPTIONS = ["All", "Pending", "Confirmed", "Completed", "Cancelled", "NoShow"];

function StatusChip({ status }) {
  const s = String(status || "").toLowerCase();

  let cls = "bg-yellow-50 text-yellow-800 border-yellow-200";
  if (s.includes("confirm")) cls = "bg-blue-50 text-blue-700 border-blue-200";
  if (s.includes("complete")) cls = "bg-green-50 text-green-700 border-green-200";
  if (s.includes("cancel") || s.includes("reject")) cls = "bg-red-50 text-red-700 border-red-200";
  if (s.includes("noshow")) cls = "bg-gray-100 text-gray-700 border-gray-200";

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black border ${cls}`}>
      {status}
    </span>
  );
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);

  // UI filters (client-side)
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // edit modal
  const [editOpen, setEditOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  const token = useMemo(() => localStorage.getItem("token"), []);

  useEffect(() => {
    setLoading(true);

    axios
      .get(`${import.meta.env.VITE_API_URL}/bookings/${pageSize}/${pageNumber}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setBookings(res.data.bookings || []);
        setTotalPages(res.data.totalPages || 0);
      })
      .catch(() => toast.error("Failed to load bookings"))
      .finally(() => setLoading(false));
  }, [pageNumber, pageSize, token]);

  const openEdit = (booking) => {
    setEditingBooking(booking);
    setEditOpen(true);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return (bookings || []).filter((b) => {
      const okStatus =
        statusFilter === "All"
          ? true
          : String(b.status || "").toLowerCase() === statusFilter.toLowerCase();

      const hay =
        `${b.bookingId} ${b.firstName} ${b.lastName} ${b.email} ${b.timeSlot}`.toLowerCase();

      const okSearch = q ? hay.includes(q) : true;
      return okStatus && okSearch;
    });
  }, [bookings, search, statusFilter]);

  return (
    <div className="w-full h-full bg-accent flex flex-col overflow-hidden">
      {/* Top Header */}
      <div className="px-6 py-5 bg-secondary text-white border-b border-secondary/20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black">Bookings</h2>
            <p className="text-white/80 text-sm mt-1">
              Review, search and update appointment bookings.
            </p>
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search booking ID / email / name..."
              className="h-11 w-full sm:w-[320px] rounded-xl px-4 bg-white text-secondary outline-none border border-white/20 focus:ring-2 focus:ring-primary/40"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 rounded-xl px-3 bg-white text-secondary outline-none border border-white/20"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All statuses" : s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table Area */}
      <div className="flex-1 min-h-0 p-4">
        {loading ? (
          <div className="w-full h-full flex justify-center items-center">
            <LoadingAnimation />
          </div>
        ) : (
          <div className="w-full h-full bg-white rounded-2xl shadow-sm border border-secondary/10 overflow-hidden">
            <div className="w-full h-full overflow-auto">
              <table className="min-w-[1200px] w-full text-sm">
                <thead className="sticky top-0 z-10 bg-accent border-b border-secondary/10">
                  <tr>
                    <th className="px-5 py-4 text-left text-xs font-black uppercase tracking-wider text-secondary/70 w-[170px]">
                      Booking ID
                    </th>
                    <th className="px-5 py-4 text-left text-xs font-black uppercase tracking-wider text-secondary/70 w-[220px]">
                      Customer
                    </th>
                    <th className="px-5 py-4 text-left text-xs font-black uppercase tracking-wider text-secondary/70 w-[300px]">
                      Email
                    </th>
                    <th className="px-5 py-4 text-left text-xs font-black uppercase tracking-wider text-secondary/70 w-[280px]">
                      Appointment
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wider text-secondary/70 w-[160px]">
                      Status
                    </th>
                    <th className="px-5 py-4 text-left text-xs font-black uppercase tracking-wider text-secondary/70 w-[260px]">
                      Notes
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wider text-secondary/70 w-[220px]">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-secondary/10">
                  {filtered.map((b, idx) => (
                    <tr
                      key={b.bookingId}
                      className={idx % 2 === 0 ? "bg-white" : "bg-secondary/[0.02]"}
                    >
                      <td className="px-5 py-4 font-black text-secondary whitespace-nowrap">
                        {b.bookingId}
                      </td>

                      <td className="px-5 py-4 text-secondary whitespace-nowrap">
                        {b.firstName} {b.lastName}
                      </td>

                      <td className="px-5 py-4 text-secondary/70 truncate" title={b.email}>
                        {b.email}
                      </td>

                      <td
                        className="px-5 py-4 text-secondary/70 truncate"
                        title={`${getFormattedDate(b.appointmentDate)} • ${b.timeSlot}`}
                      >
                        {getFormattedDate(b.appointmentDate)} • {b.timeSlot}
                      </td>

                      <td className="px-5 py-4 text-center">
                        <StatusChip status={b.status} />
                      </td>

                      <td className="px-5 py-4 text-secondary/60 truncate" title={b.notes || ""}>
                        {b.notes || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <ViewBookingInfoModal booking={b} />
                          <button
                            className="h-10 px-4 rounded-xl bg-secondary text-white font-black hover:opacity-90 transition"
                            onClick={() => openEdit(b)}
                          >
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-14 text-center text-secondary/60">
                        No bookings found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 border-t border-secondary/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-sm font-semibold text-secondary/70">
                Page {pageNumber} of {totalPages}
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="h-10 px-4 rounded-xl bg-white border border-secondary/15 text-secondary font-black disabled:opacity-50"
                  disabled={pageNumber <= 1}
                  onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                >
                  Prev
                </button>

                <button
                  className="h-10 px-4 rounded-xl bg-secondary text-white font-black hover:opacity-90 disabled:opacity-50"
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
                  className="h-10 rounded-xl border border-secondary/15 px-3 outline-none bg-white text-secondary font-bold"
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

      {/* Edit Modal */}
      {editOpen && editingBooking && (
        <AdminBookingModal
          booking={editingBooking}
          onOpenChange={(open) => {
            setEditOpen(open);
            if (!open) setEditingBooking(null);
          }}
          onUpdated={(updated) => {
            setBookings((prev) =>
              prev.map((x) => (x.bookingId === updated.bookingId ? updated : x))
            );
          }}
        />
      )}
    </div>
  );
}