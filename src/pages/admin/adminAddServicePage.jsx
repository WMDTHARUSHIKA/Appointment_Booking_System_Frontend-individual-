import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import uploadFile from "../../utils/mediaUpload";

export default function AdminAddServicePage() {
  const [serviceId, setServiceId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [altNames, setAltNames] = useState("");

  const [fee, setFee] = useState("");
  const [labelledFee, setLabelledFee] = useState("");

  const [category, setCategory] = useState("General");
  const [provider, setProvider] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(30);

  const [isVisible, setIsVisible] = useState(true);
  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const inputClass =
    "border border-primary/15 bg-white rounded-xl h-[50px] px-4 m-2 outline-none focus:ring-2 focus:ring-secondary transition";
  const labelClass = "font-semibold ml-2 text-primary";

  async function handleAddService() {
    try {
      // ✅ Added validations (these were missing)
      if (!serviceId.trim()) return toast.error("Service ID cannot be empty");
      if (!name.trim()) return toast.error("Service name cannot be empty");
      if (!description.trim()) return toast.error("Service description cannot be empty");

      if (fee === "" || Number(fee) < 0) return toast.error("Fee is required");
      if (!String(durationMinutes).trim() || Number(durationMinutes) <= 0) {
        return toast.error("Duration must be greater than 0");
      }

      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("You must be logged in to add a service");
        navigate("/login");
        return;
      }

      setIsSubmitting(true);

      // upload images
      const fileArray = Array.from(files || []);
      let imageURLs = [];

      try {
        imageURLs = await Promise.all(fileArray.map((file) => uploadFile(file)));
      } catch (e) {
        toast.error("Image upload failed. Try again.");
        return;
      }

      await axios.post(
        import.meta.env.VITE_API_URL + "/services",
        {
          serviceId: serviceId.trim(),
          name: name.trim(),
          description: description.trim(),

          fee: Number(fee),
          labelledFee: labelledFee === "" ? null : Number(labelledFee),

          altNames: altNames
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),

          images: imageURLs,
          category,
          provider: provider.trim(),

          durationMinutes: Number(durationMinutes),
          isVisible: String(isVisible) === "true",
        },
        { headers: { Authorization: "Bearer " + token } }
      );

      toast.success("Service added successfully");
      navigate("/admin/services");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add service");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-h-full overflow-y-auto hide-scroll-track bg-accent rounded-2xl p-4">
      <h1 className="w-full text-3xl font-bold mb-6 sticky top-0 bg-accent py-3 text-primary z-10">
        Add New Service
      </h1>

      <div className="flex flex-wrap items-start">
        <div className="w-full md:w-1/2 h-[120px] flex flex-col">
          <label className={labelClass}>Service ID</label>
          <input
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            placeholder="Ex: SVC001"
            className={inputClass}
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
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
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
            placeholder="Ex: Dr. Silva / Advisor / Staff"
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
          onClick={handleAddService}
          disabled={isSubmitting}
          className="bg-secondary text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition disabled:opacity-50"
        >
          {isSubmitting ? "Adding..." : "Add Service"}
        </button>
      </div>
    </div>
  );
}