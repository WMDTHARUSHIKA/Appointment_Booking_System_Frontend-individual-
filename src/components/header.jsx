// src/components/Header.jsx
import { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { LuPanelLeftClose } from "react-icons/lu";
import { Link, NavLink, useLocation } from "react-router-dom";
import UserData from "./UserData";

const HEADER_BG = "#0f172a"; // ✅ change this to any color you want

function getRoleFromToken(token) {
  try {
    const payloadBase64Url = token.split(".")[1];
    const payloadBase64 = payloadBase64Url.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(payloadBase64);
    const payload = JSON.parse(json);
    return payload?.role ?? null;
  } catch {
    return null;
  }
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const location = useLocation();

  const isAdmin = userRole === "admin";

  useEffect(() => {
    const token = localStorage.getItem("token");
    setUserRole(token ? getRoleFromToken(token) : null);
    setIsOpen(false);
  }, [location.pathname]);

  const navClass = ({ isActive }) =>
    [
      "px-4 py-2 rounded-2xl text-[15px] font-extrabold tracking-wide transition",
      "border",
      isActive
        ? "text-emerald-200 bg-emerald-400/10 border-emerald-300/20"
        : "text-white/80 hover:text-white hover:bg-white/10 border-transparent",
    ].join(" ");

  const mobileLinkClass =
    "w-full text-left text-[15px] font-black py-3 px-4 rounded-2xl transition " +
    "text-white/85 hover:text-white hover:bg-white/10";

  return (
    <header
      className="w-full sticky top-0 z-50 border-b border-white/10 shadow-lg"
      style={{ backgroundColor: HEADER_BG }} // ✅ background color applied here
    >
      <div className="h-[84px] mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/15 transition border border-white/10"
            aria-label="Open menu"
            aria-expanded={isOpen}
          >
            <GiHamburgerMenu size={22} color="#ffffff" />
          </button>

          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-[42px] w-[42px] rounded-2xl bg-white/10 p-2 object-contain border border-white/10"
            />
            <span className="text-white text-[18px] sm:text-[20px] lg:text-[22px] font-black tracking-tight">
              Appointment Booking
            </span>
          </Link>
        </div>

        {/* Center */}
        <nav className="hidden lg:flex items-center gap-2">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <NavLink to="/services" className={navClass}>
            Services
          </NavLink>
          
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="pl-4 border-l border-white/10">
            <UserData />
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setIsOpen(false)}
          />

          <div
            className="absolute left-0 top-0 h-full w-[340px] shadow-2xl border-r border-white/10"
            style={{ backgroundColor: HEADER_BG }} // ✅ same background for drawer
          >
            <div className="h-[84px] px-4 flex items-center gap-3 border-b border-white/10">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-[40px] w-[40px] rounded-2xl bg-white/10 p-2 object-contain border border-white/10"
              />
              <h1 className="text-white text-[18px] font-black">
                Appointment Booking
              </h1>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="ml-auto inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/15 transition border border-white/10"
                aria-label="Close menu"
              >
                <LuPanelLeftClose size={22} color="#ffffff" />
              </button>
            </div>

            <div className="p-4 flex flex-col gap-2">
              <Link to="/" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link to="/services" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
                Services
              </Link>
              {!isAdmin && (
                <Link
                  to="/my-appointments"
                  className={mobileLinkClass}
                  onClick={() => setIsOpen(false)}
                >
                  My Appointments
                </Link>
              )}
              <Link to="/about" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
                About
              </Link>
              <Link to="/contact" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </div>

            <div className="absolute bottom-0 left-0 w-full p-4 border-t border-white/10 bg-black/10">
              <UserData />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}