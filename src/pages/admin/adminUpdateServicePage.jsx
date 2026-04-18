import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import uploadFile from "../../utils/mediaUpload";

export default function AdminUpdateServicePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const service = location.state;

  // If user refreshes page, state may be lost
  if (!service) {
    navigate("/admin/services");
    return null;
  }

  const [serviceId] = useState(service?.serviceId || "");
  const [name, setName] = useState(service?.name || "");
  const [description, setDescription] = useState(service?.description || "");
  const [altNames, setAltNames] = useState((service?.altNames || []).join(","));

  const [fee, setFee] = useState(service?.fee ?? "");
  const [labelledFee, setLabelledFee] = useState(service?.labelledFee ?? "");

  const [category, setCategory] = useState(service?.category || "General");
  const [provider, setProvider] = useState(service?.provider || "");
  const [durationMinutes, setDurationMinutes] = useState(service?.durationMinutes || 30);

  const [isVisible, setIsVisible] = useState(service?.isVisible ?? true);
  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputClass =
    "border border-primary/15 bg-white rounded-xl h-[50px] px-4 m-2 outline-none focus:ring-2 focus:ring-secondary transition";
  const labelClass = "font-semibold ml-2 text-primary";

  async function handleUpdateService() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("You must be logged in to update a service");
        navigate("/login");
        return;
      }

      if (!name.trim()) return toast.error("Service name cannot be empty");
      if (!description.trim()) return toast.error("Service description cannot be empty");
      if (!String(durationMinutes).trim() || Number(durationMinutes) <= 0)
        return toast.error("Duration must be greater than 0");

      setIsSubmitting(true);

      const fileArray = Array.from(files || []);
      let imageURLs = await Promise.all(fileArray.map((file) => uploadFile(file)));
      if (imageURLs.length === 0) imageURLs = service.images || [];

      await axios.put(
        import.meta.env.VITE_API_URL + "/services/" + serviceId,
        {
          name,
          description,
          fee,
          labelledFee,
          altNames: altNames
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          images: imageURLs,
          category,
          provider,
          durationMinutes: Number(durationMinutes),
          isVisible: isVisible === true || isVisible === "true",
        },
        { headers: { Authorization: "Bearer " + token } }
      );

      toast.success("Service updated successfully");
      navigate("/admin/services");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update service");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-h-full overflow-y-auto hide-scroll-track bg-accent rounded-2xl p-4">
      <h1 className="w-full text-3xl font-bold mb-6 sticky top-0 bg-accent py-3 text-primary z-10">
        Edit Service
      </h1>

      <div className="flex flex-wrap items-start">
        <div className="w-full md:w-1/2 h-[120px] flex flex-col">
          <label className={labelClass}>Service ID</label>
          <input
            value={serviceId}
            disabled
            className={inputClass + " opacity-60 cursor-not-allowed"}
          />
        </div>

        <div className="w-full md:w-1/2 h-[120px] flex flex-col">
          <label className={labelClass}>Service Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Consultation"
            className={inputClass}
          />
        </div>

        <div className="w-full h-[180px] flex flex-col">
          <label className={labelClass}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter service description"
            className="border border-primary/15 bg-white rounded-xl h-[110px] px-4 py-3 m-2 outline-none focus:ring-2 focus:ring-secondary transition resize-none"
          />
        </div>

        <div className="w-full h-[120px] flex flex-col">
          <label className={labelClass}>Images</label>
          <input
            multiple
            type="file"
            onChange={(e) => setFiles(e.target.files)}
            className="border border-primary/15 bg-white rounded-xl h-[50px] px-4 py-3 m-2 outline-none focus:ring-2 focus:ring-secondary transition"
          />
        </div>

        <div className="w-full h-[120px] flex flex-col">
          <label className={labelClass}>Alternative Names (Comma Separated)</label>
          <input
            value={altNames}
            onChange={(e) => setAltNames(e.target.value)}
            placeholder="Ex: Advice, Consultation, Checkup"
            className={inputClass}
          />
        </div>

        <div className="w-full md:w-1/2 h-[120px] flex flex-col">
          <label className={labelClass}>Fee</label>
          <input
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            type="number"
            placeholder="Ex: 1500"
            className={inputClass}
          />
        </div>

        <div className="w-full md:w-1/2 h-[120px] flex flex-col">
          <label className={labelClass}>Labelled Fee (Optional)</label>
          <input
            value={labelledFee}
            onChange={(e) => setLabelledFee(e.target.value)}
            type="number"
            placeholder="Ex: 2000"
            className={inputClass}
          />
        </div>

        <div className="w-full md:w-1/3 h-[120px] flex flex-col">
          <label className={labelClass}>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            <option value="General">General</option>
            <option value="Counseling">Counseling</option>
            <option value="Dental">Dental</option>
            <option value="IT Support">IT Support</option>
            <option value="Career Guidance">Career Guidance</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="w-full md:w-1/3 h-[120px] flex flex-col">
          <label className={labelClass}>Provider (Optional)</label>
          <input
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            placeholder="Ex: Dr. Silva / Advisor"
            className={inputClass}
          />
        </div>

        <div className="w-full md:w-1/3 h-[120px] flex flex-col">
          <label className={labelClass}>Duration (minutes)</label>
          <input
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            type="number"
            placeholder="Ex: 30"
            className={inputClass}
          />
        </div>

        <div className="w-full md:w-1/4 h-[120px] flex flex-col">
          <label className={labelClass}>Is Visible</label>
          <select
            value={String(isVisible)}
            onChange={(e) => setIsVisible(e.target.value)}
            className={inputClass}
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>
      </div>

      <div className="w-full bg-white sticky bottom-0 rounded-b-2xl flex justify-end items-center p-4 gap-4 border-t border-primary/10 mt-4">
        <button
          onClick={() => navigate("/admin/services")}
          className="bg-gray-400 text-white font-bold px-6 py-3 rounded-xl hover:bg-gray-500 transition"
        >
          Cancel
        </button>

        <button
          onClick={handleUpdateService}
          disabled={isSubmitting}
          className="bg-secondary text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition disabled:opacity-50"
        >
          {isSubmitting ? "Updating..." : "Update Service"}
        </button>
      </div>
    </div>
  );
}