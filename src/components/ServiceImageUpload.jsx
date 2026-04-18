import { useState } from "react";
import toast from "react-hot-toast";
import uploadFile from "../utils/mediaUpload";

export default function ServiceImageUpload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");

  async function upload() {
    if (!file) return toast.error("Please select an image first");

    try {
      setIsUploading(true);
      const url = await uploadFile(file);
      setUploadedUrl(url);
      onUploaded?.(url);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error("Upload failed");
      console.log(err);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-6 border border-primary/10">
      <h2 className="text-lg font-bold text-primary mb-2">Upload Service Image</h2>

      <input
        type="file"
        onChange={(e) => {
          setFile(e.target.files?.[0] || null);
          setUploadedUrl("");
        }}
        className="w-full rounded-xl border border-primary/15 bg-accent px-4 py-3 text-primary file:mr-4 file:rounded-lg file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-white hover:file:opacity-90"
      />

      <button
        onClick={upload}
        disabled={isUploading || !file}
        className="mt-4 h-[46px] w-full rounded-xl bg-secondary text-white font-semibold shadow-md transition hover:opacity-90 disabled:opacity-50"
      >
        {isUploading ? "Uploading..." : "Upload"}
      </button>

      {uploadedUrl && (
        <div className="mt-4 rounded-xl bg-accent p-4 border border-primary/10">
          <p className="text-sm text-primary font-semibold mb-1">Uploaded URL</p>
          <p className="text-sm break-all text-primary/70">{uploadedUrl}</p>
        </div>
      )}
    </div>
  );
}