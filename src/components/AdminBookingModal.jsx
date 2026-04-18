import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AdminBookingModal({ booking, onUpdated, onOpenChange }) {
  const bookingId = booking?.bookingId || booking?.orderId;

  const [status, setStatus] = useState(booking?.status || "Pending");
  const [notes, setNotes] = useState(booking?.notes || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setStatus(booking?.status || "Pending");
    setNotes(booking?.notes || "");
  }, [booking]);

  const save = async () => {
    const token = localStorage.getItem("token");
    if (!bookingId) return;

    setSaving(true);
    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_API_URL}/bookings/${bookingId}`,
        { status, notes },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Booking updated");
      onUpdated?.(res.data.booking || res.data.order);
      onOpenChange?.(false);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to update booking");
    } finally {
      setSaving(false);
    }
  };

  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-primary/10 flex items-center justify-between">
          <div>
            <div className="text-primary font-bold text-lg">{bookingId}</div>
            <div className="text-primary/70 text-sm">
              {booking.firstName} {booking.lastName} • {booking.email}
            </div>
            <div className="text-primary/70 text-sm mt-1">
              Appointment: {(booking.appointmentDate || booking.date || "").toString()} •{" "}
              {booking.timeSlot || "-"}
            </div>
          </div>

          <button
            className="text-primary/60 hover:text-primary"
            onClick={() => onOpenChange?.(false)}
            disabled={saving}
          >
            Close
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-primary/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary"
              disabled={saving}
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="NoShow">NoShow</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary mb-2">
              Admin Note
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Add internal note (admin only)..."
              className="w-full border border-primary/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary"
              disabled={saving}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              className="px-5 py-2 rounded-full border border-primary/20 text-primary hover:bg-gray-50 transition"
              onClick={() => onOpenChange?.(false)}
              disabled={saving}
            >
              Cancel
            </button>
            <button
              className="px-6 py-2 rounded-full bg-secondary text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
              onClick={save}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}