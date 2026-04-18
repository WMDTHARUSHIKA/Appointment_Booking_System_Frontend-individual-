import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { CgClose } from "react-icons/cg";

const DEFAULT_SLOTS = [
  "09:00 - 09:30",
  "09:30 - 10:00",
  "10:00 - 10:30",
  "10:30 - 11:00",
  "11:00 - 11:30",
  "14:00 - 14:30",
  "14:30 - 15:00",
  "15:00 - 15:30",
];

export default function BookingDetailsModal({ service, onBooked }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isProfileLoading, setIsProfileLoading] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");

  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(DEFAULT_SLOTS[0]);
  const [notes, setNotes] = useState("");

  const navigate = useNavigate();

  const serviceId = service?.serviceId || service?.productId;
  const serviceName = service?.name || "Selected Service";

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1); // tomorrow
    return d.toISOString().slice(0, 10);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to book an appointment");
      navigate("/login");
      return;
    }

    setIsProfileLoading(true);
    axios
      .get(import.meta.env.VITE_API_URL + "/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const user = res.data || {};
        setFirstName(user.firstName || "");
        setLastName(user.lastName || "");
        setPhone(user.phone || "");
      })
      .catch((err) => {
        if (err?.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          toast.error("Failed to load your profile");
        }
      })
      .finally(() => setIsProfileLoading(false));
  }, [isVisible, navigate]);

  async function confirmBooking() {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to book");
      navigate("/login");
      return;
    }

    if (!serviceId) {
      toast.error("Service not selected");
      return;
    }

    if (!appointmentDate) {
      toast.error("Please select appointment date");
      return;
    }

    if (!timeSlot) {
      toast.error("Please select a time slot");
      return;
    }

    if (!phone.trim()) {
      toast.error("Phone number is required");
      return;
    }

    const payload = {
      serviceId,
      firstName,
      lastName,
      phone,
      appointmentDate,
      timeSlot,
      notes,
    };

    try {
      setIsBooking(true);

      const response = await axios.post(
        import.meta.env.VITE_API_URL + "/bookings",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Appointment booked successfully");
      const created = response.data.booking || response.data;

      setIsVisible(false);
      onBooked?.(created);

      navigate("/booking-success", {
        state: { bookingId: created?.bookingId || created?.orderId || "" },
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to book appointment");
    } finally {
      setIsBooking(false);
    }
  }

  return (
    <>
      <button
        className="bg-secondary text-white px-5 py-3 rounded-2xl hover:opacity-90 transition font-semibold"
        onClick={() => setIsVisible(true)}
      >
        Book Appointment
      </button>

      {isVisible && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <div className="w-full max-w-[520px] bg-white rounded-3xl shadow-2xl p-6 relative border border-primary/10">
            <button
              onClick={() => setIsVisible(false)}
              disabled={isBooking}
              className="w-10 h-10 flex items-center justify-center rounded-full text-primary absolute right-4 top-4 text-xl hover:bg-red-500 hover:text-white transition-all duration-300"
            >
              <CgClose />
            </button>

            <h1 className="text-2xl font-black text-primary mb-1">
              Booking Details
            </h1>
            <p className="text-sm text-primary/60 mb-5">
              Service: <span className="font-semibold">{serviceName}</span>
            </p>

            {isProfileLoading ? (
              <div className="py-10 flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-primary/70">Loading your details...</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full border border-primary/15 bg-accent rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                    type="text"
                    placeholder="First Name"
                  />
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full border border-primary/15 bg-accent rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                    type="text"
                    placeholder="Last Name"
                  />
                </div>

                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-primary/15 bg-accent rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                  type="text"
                  placeholder="Phone Number"
                />

                <input
                  value={appointmentDate}
                  min={minDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="w-full border border-primary/15 bg-accent rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                  type="date"
                />

                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full border border-primary/15 bg-accent rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                >
                  {DEFAULT_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Notes (optional)"
                  className="w-full border border-primary/15 bg-accent rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-secondary transition"
                />

                <button
                  onClick={confirmBooking}
                  disabled={isBooking}
                  className="bg-primary text-white px-4 py-3 rounded-xl hover:bg-secondary transition-all duration-300 mt-3 shadow-md font-medium disabled:opacity-60"
                >
                  {isBooking ? "Booking..." : "Confirm Booking"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}