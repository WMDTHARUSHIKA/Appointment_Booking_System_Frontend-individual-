import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { GoogleOAuthProvider } from "@react-oauth/google";

import PublicLayout from "./layouts/publicLayout";

import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import ForgetPassword from "./pages/forgetPassword";

import AdminPage from "./pages/admin"; // should show Bookings/Services/Users now
import Test from "./components/test";

export default function App() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <div className="w-full min-h-screen bg-accent text-primary">
        <Toaster position="top-right" />

        <Routes>
          {/* Public layout (Header/Footer) */}
          <Route element={<PublicLayout />}>
            {/* Booking system routes live inside HomePage */}
            <Route path="/*" element={<HomePage />} />

            {/* Auth */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgetPassword />} />
          </Route>

          {/* Admin area (separate from public layout) */}
          <Route path="/admin/*" element={<AdminPage />} />

          {/* Dev only */}
          <Route path="/test" element={<Test />} />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}