import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { BiFilterAlt, BiSearch } from "react-icons/bi";
import ServiceCard from "../components/ServiceCard";
import LoadingAnimation from "../components/loadingAnimation";

const BRAND = "#0f172a";

const DEFAULT_CATEGORIES = [
  "All",
  "General",
  "Counseling",
  "Dental",
  "IT Support",
  "Career Guidance",
  "Other",
];

const FEE_RANGES = [
  { value: "all", label: "All fees", min: null, max: null },
  { value: "0-1000", label: "0 - 1,000", min: 0, max: 1000 },
  { value: "1000-3000", label: "1,000 - 3,000", min: 1000, max: 3000 },
  { value: "3000-5000", label: "3,000 - 5,000", min: 3000, max: 5000 },
  { value: "5000+", label: "5,000+", min: 5000, max: null },
];

export default function ServicePage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedFeeRange, setSelectedFeeRange] = useState("all");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      try {
        let url = `${import.meta.env.VITE_API_URL}/services`;
        if (searchQuery.trim()) {
          url = `${import.meta.env.VITE_API_URL}/services/search/${encodeURIComponent(
            searchQuery.trim()
          )}`;
        }

        const res = await axios.get(url);
        const data = res.data;
        const list = Array.isArray(data) ? data : data?.services || [];
        if (!cancelled) setServices(list);
      } catch {
        if (!cancelled) toast.error("Failed to fetch services.");
        if (!cancelled) setServices([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    const t = setTimeout(load, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [searchQuery]);

  const safeServices = useMemo(
    () => (Array.isArray(services) ? services : []),
    [services]
  );

  const categoryOptions = useMemo(() => {
    const set = new Set(DEFAULT_CATEGORIES);
    for (const s of safeServices) if (s?.category) set.add(String(s.category));
    const arr = Array.from(set);
    arr.sort((a, b) => a.localeCompare(b));
    return arr;
  }, [safeServices]);

  const filteredServices = useMemo(() => {
    const range =
      FEE_RANGES.find((r) => r.value === selectedFeeRange) || FEE_RANGES[0];

    return safeServices.filter((s) => {
      if (s?.isVisible === false) return false;

      const fee = Number(s?.fee ?? s?.price ?? 0);
      const category = String(s?.category || "").trim();

      const okCategory =
        selectedCategory === "All"
          ? true
          : category.toLowerCase() === selectedCategory.toLowerCase();

      const okMin = range.min == null ? true : fee >= range.min;
      const okMax = range.max == null ? true : fee <= range.max;

      return okCategory && okMin && okMax;
    });
  }, [safeServices, selectedCategory, selectedFeeRange]);

  const clear = () => {
    setSelectedCategory("All");
    setSelectedFeeRange("all");
  };

  return (
    <div className="min-h-[calc(100vh-84px)] bg-slate-50">
      {/* Top header band */}
      <div className="w-full bg-[#0f172a] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-white/70 text-xs font-extrabold tracking-[0.18em] uppercase">
                Browse & Book
              </p>
              <h1 className="text-3xl sm:text-4xl font-black text-white mt-2">
                Find a Service
              </h1>
              <p className="text-white/75 mt-3 max-w-2xl leading-7">
                Search and filter services, compare details, then book your time
                slot.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 rounded-2xl bg-white/10 border border-white/10 text-white/85 text-sm font-extrabold">
                Total: {safeServices.filter((x) => x?.isVisible !== false).length}
              </span>
              <span className="px-4 py-2 rounded-2xl bg-emerald-400/15 border border-emerald-300/20 text-emerald-100 text-sm font-extrabold">
                Showing: {loading ? "…" : filteredServices.length}
              </span>
            </div>
          </div>

          {/* Top search bar (nice on mobile) */}
          <div className="mt-7">
            <div className="bg-white/95 rounded-3xl border border-white/10 overflow-hidden flex items-center px-4 shadow-sm focus-within:ring-2 focus-within:ring-white/40 transition">
              <BiSearch className="text-[#0f172a]/55" size={20} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g., Dental, Counseling)..."
                className="w-full h-12 outline-none px-3 text-[#0f172a] bg-transparent placeholder:text-[#0f172a]/40"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[340px_1fr] gap-6">
          {/* Filters */}
          <aside className="h-fit lg:sticky lg:top-[96px]">
            <div className="rounded-3xl bg-white/90 backdrop-blur border border-[#0f172a]/10 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-[#0f172a]/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-10 h-10 rounded-2xl bg-[#0f172a]/10 text-[#0f172a] flex items-center justify-center">
                    <BiFilterAlt size={20} />
                  </span>
                  <div>
                    <h2 className="text-lg font-black text-[#0f172a]">
                      Filters
                    </h2>
                    <p className="text-xs text-[#0f172a]/60 font-bold">
                      Narrow down results
                    </p>
                  </div>
                </div>

                <button
                  onClick={clear}
                  className="px-4 py-2 rounded-2xl bg-slate-100 text-[#0f172a] font-black text-sm hover:bg-slate-200 transition"
                >
                  Reset
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <label className="text-sm font-extrabold text-[#0f172a]/70">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="mt-2 w-full h-11 rounded-2xl border border-[#0f172a]/15 px-3 outline-none bg-white focus:ring-2 focus:ring-sky-500/25"
                  >
                    {categoryOptions.map((c) => (
                      <option key={c} value={c}>
                        {c === "All" ? "All categories" : c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-extrabold text-[#0f172a]/70">
                    Fee range
                  </label>
                  <select
                    value={selectedFeeRange}
                    onChange={(e) => setSelectedFeeRange(e.target.value)}
                    className="mt-2 w-full h-11 rounded-2xl border border-[#0f172a]/15 px-3 outline-none bg-white focus:ring-2 focus:ring-sky-500/25"
                  >
                    {FEE_RANGES.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => {
                    // keeps behavior simple: relies on searchQuery effect + local filtering
                    // (button still feels good for UX)
                  }}
                  className="w-full h-11 rounded-2xl text-white font-black shadow-sm hover:opacity-95 transition"
                  style={{ background: BRAND }}
                >
                  Apply filters
                </button>

                {!loading && (
                  <p className="text-sm text-[#0f172a]/60">
                    Showing{" "}
                    <b className="text-[#0f172a]">{filteredServices.length}</b>{" "}
                    service(s)
                  </p>
                )}
              </div>
            </div>
          </aside>

          {/* List */}
          <section className="min-h-[300px]">
            {loading ? (
              <div className="w-full py-16 flex justify-center">
                <LoadingAnimation />
              </div>
            ) : filteredServices.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#0f172a]/10 p-10 text-center">
                <p className="text-[#0f172a] font-black text-lg">
                  No services found
                </p>
                <p className="text-[#0f172a]/60 mt-2">
                  Try changing category/fee range or clearing filters.
                </p>
                <button
                  onClick={clear}
                  className="mt-5 h-11 px-5 rounded-2xl bg-slate-100 text-[#0f172a] font-black hover:bg-slate-200 transition"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredServices.map((s) => (
                  <ServiceCard key={s.serviceId || s._id} service={s} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}