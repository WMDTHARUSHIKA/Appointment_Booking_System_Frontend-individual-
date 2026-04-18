import { Link, Route, Routes, useLocation } from "react-router-dom";
import { FaRegListAlt } from "react-icons/fa";
import { MdOutlineInventory2 } from "react-icons/md";
import { LuUsersRound } from "react-icons/lu";
import { HiOutlineHome } from "react-icons/hi";

import AdminBookingsPage from "./admin/adminBookingsPage";
import AdminServicesPage from "./admin/adminServicesPage";
import AdminAddServicePage from "./admin/adminAddServicePage";
import AdminUpdateServicePage from "./admin/adminUpdateServicePage";
import AdminUsersPage from "./admin/adminUsersPage";

export default function AdminPage() {
  const location = useLocation();

  const navClass = (path) =>
    `flex w-full px-4 py-3 gap-3 items-center rounded-xl transition font-bold ${
      location.pathname === path
        ? "bg-secondary text-white shadow-sm"
        : "text-primary hover:bg-accent"
    }`;

  return (
    <div className="w-full h-screen flex bg-accent overflow-hidden">
      {/* Sidebar */}
      <div className="w-[300px] h-full bg-white border-r border-primary/10 p-5 hidden lg:flex flex-col">
        <div className="pb-5 border-b border-primary/10">
          <h1 className="text-2xl font-black text-primary">Admin Panel</h1>
          <p className="text-sm text-primary/60 mt-1">Manage services & bookings</p>
        </div>

        <div className="flex flex-col gap-2 mt-5">
          <Link className={navClass("/")} to="/">
            <HiOutlineHome /> Home
          </Link>

          <Link className={navClass("/admin")} to="/admin">
            <FaRegListAlt /> Bookings
          </Link>

          <Link className={navClass("/admin/services")} to="/admin/services">
            <MdOutlineInventory2 /> Services
          </Link>

          <Link className={navClass("/admin/users")} to="/admin/users">
            <LuUsersRound /> Users
          </Link>
        </div>

        <div className="mt-auto pt-4 border-t border-primary/10 text-xs text-primary/50">
          Clinic Booking • Admin
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 h-full overflow-hidden p-3 lg:p-4">
        <div className="w-full h-full rounded-2xl bg-white shadow-sm border border-primary/10 overflow-hidden">
          <Routes>
            <Route index element={<AdminBookingsPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="add-service" element={<AdminAddServicePage />} />
            <Route path="update-service" element={<AdminUpdateServicePage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}