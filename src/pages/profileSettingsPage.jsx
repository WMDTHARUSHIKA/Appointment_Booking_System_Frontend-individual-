import axios from "axios";
import { useEffect, useState } from "react";
import uploadFile from "../utils/mediaUpload";
import toast from "react-hot-toast";

export default function ProfileSettingsPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [existingImageUrl, setExistingImageUrl] = useState("");
  const [file, setFile] = useState(null);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return (window.location.href = "/login");

    setLoadingProfile(true);
    axios
      .get(import.meta.env.VITE_API_URL + "/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setFirstName(res.data.firstName || "");
        setLastName(res.data.lastName || "");
        setExistingImageUrl(res.data.image || "");
      })
      .catch(() => {
        localStorage.removeItem("token");
        toast.error("Please login again");
        window.location.href = "/login";
      })
      .finally(() => setLoadingProfile(false));
  }, []);

  async function updateProfile() {
    try {
      const token = localStorage.getItem("token");
      if (!token) return (window.location.href = "/login");

      setUpdatingProfile(true);

      const updated = { firstName, lastName, image: existingImageUrl };
      if (file) updated.image = await uploadFile(file, "profiles");

      await axios.put(import.meta.env.VITE_API_URL + "/users/", updated, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Profile updated");
      window.location.reload();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to update profile");
    } finally {
      setUpdatingProfile(false);
    }
  }

  async function changePassword() {
    try {
      if (!password.trim()) return toast.error("Password cannot be empty");
      if (password !== confirmPassword) return toast.error("Passwords do not match");

      const token = localStorage.getItem("token");
      if (!token) return (window.location.href = "/login");

      setChangingPassword(true);

      await axios.post(
        import.meta.env.VITE_API_URL + "/users/update-password",
        { password },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Password changed");
      setPassword("");
      setConfirmPassword("");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to change password");
    } finally {
      setChangingPassword(false);
    }
  }

  const previewImage = file ? URL.createObjectURL(file) : existingImageUrl || "";

  if (loadingProfile) {
    return (
      <div className="min-h-[calc(100vh-100px)] bg-accent flex items-center justify-center">
        <div className="flex items-center gap-3 text-primary/70 font-semibold">
          <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
          Loading profile...
        </div>
      </div>
    );
  }

  const input =
    "w-full h-11 rounded-xl border border-primary/15 bg-accent px-4 outline-none focus:ring-2 focus:ring-secondary/30";

  return (
    <div className="min-h-[calc(100vh-100px)] bg-accent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-primary">Profile Settings</h1>
          <p className="text-primary/60 mt-2">Update your profile and security settings.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Profile */}
          <div className="bg-white border border-primary/10 rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-black text-primary">Profile</h2>

            <div className="mt-5 flex items-center gap-4">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Profile"
                  className="w-16 h-16 rounded-2xl object-cover border border-primary/10 bg-accent"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl border border-primary/10 bg-accent" />
              )}

              <div className="flex-1">
                <p className="text-sm text-primary/60 font-semibold">Profile photo</p>
                <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
              </div>
            </div>

            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              <input className={input} value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name" />
              <input className={input} value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last name" />
            </div>

            <button
              onClick={updateProfile}
              disabled={updatingProfile}
              className="mt-5 h-11 px-5 rounded-xl bg-secondary text-white font-black hover:opacity-90 transition disabled:opacity-60"
            >
              {updatingProfile ? "Updating..." : "Update Profile"}
            </button>
          </div>

          {/* Security */}
          <div className="bg-white border border-primary/10 rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-black text-primary">Security</h2>

            <div className="mt-5 grid gap-3">
              <input className={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" />
              <input className={input} type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm password" />
            </div>

            <button
              onClick={changePassword}
              disabled={changingPassword}
              className="mt-5 h-11 px-5 rounded-xl bg-primary text-white font-black hover:opacity-90 transition disabled:opacity-60"
            >
              {changingPassword ? "Changing..." : "Change Password"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}