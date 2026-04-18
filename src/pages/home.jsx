import { Route, Routes } from "react-router-dom";

import LandingPage from "./landingPage";
import AboutPage from "./about";
import ContactPage from "./contact";

import ServicePage from "./servicePage";
import ServicesOverview from "./servicesOverview";

import AppointmentCart from "./appointmentCart";
import BookAppointment from "./bookAppointment";
import BookingSuccessPage from "./bookingSuccess";

import MyAppointmentsPage from "./myAppointmentsPage";
import ProfileSettingsPage from "./profileSettingsPage";

export default function HomePage() {
  return (
    <Routes>
      <Route index element={<LandingPage />} />

      <Route path="about" element={<AboutPage />} />
      <Route path="contact" element={<ContactPage />} />

      <Route path="services" element={<ServicePage />} />
      <Route path="services/:serviceId" element={<ServicesOverview />} />

      <Route path="appointment-cart" element={<AppointmentCart />} />
      <Route path="book-appointment" element={<BookAppointment />} />
      <Route path="booking-success" element={<BookingSuccessPage />} />

      <Route path="my-appointments" element={<MyAppointmentsPage />} />
      <Route path="settings" element={<ProfileSettingsPage />} />

      <Route path="*" element={<div className="p-10 text-primary">404 Not Found</div>} />
    </Routes>
  );
}