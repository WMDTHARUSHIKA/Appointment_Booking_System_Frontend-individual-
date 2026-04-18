import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { CiEdit } from "react-icons/ci";
import { FaPlus } from "react-icons/fa";

import LoadingAnimation from "../../components/loadingAnimation";
import DeleteModal from "../../components/DeleteModal.jsx";
import { getFormattedPrice } from "../../utils/feeFormat";

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoading(true);

    axios
      .get(import.meta.env.VITE_API_URL + "/services", {
        headers: { Authorization: "Bearer " + token },
      })
      .then((res) => {
        const data = res.data;
        const list = Array.isArray(data) ? data : (data?.services || []);
        setServices(list);
      })
      .catch(() => toast.error("Failed to load services"))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const set = new Set(["All"]);
    (services || []).forEach((s) => s?.category && set.add(String(s.category)));
    return Array.from(set);
  }, [services]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return (services || []).filter((s) => {
      const okCat = category === "All" ? true : String(s.category || "").toLowerCase() === category.toLowerCase();
      const hay = `${s.serviceId} ${s.name} ${s.provider || ""}`.toLowerCase();
      const okQ = query ? hay.includes(query) : true;
      return okCat && okQ;
    });
  }, [services, q, category]);

  return (
    <div className="w-full h-full bg-accent flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 bg-secondary text-white border-b border-secondary/20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black">Services</h2>
            <p className="text-white/80 text-sm mt-1">
              Add, update, hide or remove services.
            </p>
          </div>

          <Link
            to="/admin/add-service"
            className="h-11 px-5 rounded-xl bg-white text-secondary font-black flex items-center justify-center gap-2 hover:bg-white/90 transition"
          >
            <FaPlus size={14} /> Add Service
          </Link>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name / provider / ID..."
            className="h-11 w-full sm:w-[340px] rounded-xl px-4 bg-white text-secondary outline-none border border-white/20 focus:ring-2 focus:ring-primary/40"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-11 rounded-xl px-3 bg-white text-secondary outline-none border border-white/20"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? "All categories" : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 min-h-0 p-4">
        {loading ? (
          <div className="w-full h-full flex justify-center items-center">
            <LoadingAnimation />
          </div>
        ) : (
          <div className="w-full h-full bg-white rounded-2xl shadow-sm border border-secondary/10 overflow-hidden">
            <div className="w-full h-full overflow-auto">
              <table className="min-w-[1100px] w-full text-sm">
                <thead className="sticky top-0 z-10 bg-accent border-b border-secondary/10">
                  <tr>
                    <th className="px-5 py-4 text-left text-xs font-black uppercase tracking-wider text-secondary/70 w-[140px]">
                      Service ID
                    </th>
                    <th className="px-5 py-4 text-left text-xs font-black uppercase tracking-wider text-secondary/70 w-[360px]">
                      Service
                    </th>
                    <th className="px-5 py-4 text-right text-xs font-black uppercase tracking-wider text-secondary/70 w-[160px]">
                      Fee
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wider text-secondary/70 w-[160px]">
                      Category
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wider text-secondary/70 w-[130px]">
                      Duration
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wider text-secondary/70 w-[110px]">
                      Image
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wider text-secondary/70 w-[150px]">
                      Visibility
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wider text-secondary/70 w-[150px]">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-secondary/10">
                  {filtered.map((s, idx) => (
                    <tr
                      key={s.serviceId || idx}
                      className={idx % 2 === 0 ? "bg-white" : "bg-secondary/[0.02]"}
                    >
                      <td className="px-5 py-4 font-black text-secondary whitespace-nowrap">
                        {s.serviceId}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex flex-col">
                          <span className="font-black text-secondary">{s.name}</span>
                          <span className="text-xs text-secondary/60">
                            {s.provider ? `Provider: ${s.provider}` : "—"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right font-black text-secondary whitespace-nowrap">
                        {getFormattedPrice(s.fee ?? s.price ?? 0)}
                      </td>

                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex px-3 py-1 rounded-full bg-primary/15 text-secondary border border-secondary/10 text-xs font-black">
                          {s.category || "General"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center text-secondary/70 font-bold">
                        {s.durationMinutes ? `${s.durationMinutes} min` : "—"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center">
                          <img
                            src={s.images?.[0] || "/images/default-service.png"}
                            alt={s.name}
                            className="h-12 w-12 rounded-xl object-cover border border-secondary/10 bg-accent"
                            loading="lazy"
                          />
                        </div>
                      </td>

                      <td className="px-5 py-4 text-center">
                        {s.isVisible ? (
                          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700 border border-blue-200">
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                            Visible
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-black text-gray-700 border border-gray-200">
                            <span className="h-2 w-2 rounded-full bg-gray-500" />
                            Hidden
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center items-center gap-3">
                          <Link
                            to="/admin/update-service"
                            state={s}
                            className="w-10 h-10 rounded-full inline-flex items-center justify-center hover:bg-accent text-secondary transition"
                            title="Edit"
                          >
                            <CiEdit size={22} />
                          </Link>

                          <DeleteModal
                            service={s}
                            onDeleted={(id) =>
                              setServices((prev) => prev.filter((x) => x.serviceId !== id))
                            }
                          />
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-5 py-14 text-center text-secondary/60">
                        No services found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-secondary/10 text-sm text-secondary/60 font-semibold">
              Showing {filtered.length} service(s)
            </div>
          </div>
        )}
      </div>
    </div>
  );
}