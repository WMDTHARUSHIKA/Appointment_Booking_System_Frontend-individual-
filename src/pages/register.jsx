import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";

export default function RegisterPage() {
  const APP_NAME = "Appointment Booking System";
  const BRAND = "#0f172a";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const navigate = useNavigate();
  const API = useMemo(() => import.meta.env.VITE_API_URL, []);

  const googleLogin = useGoogleLogin({
    onSuccess: async (googleRes) => {
      try {
        setGoogleLoading(true);
        const res = await axios.post(API + "/users/google-login", {
          token: googleRes.access_token,
        });

        localStorage.setItem("token", res.data.token);
        toast.success("Login successful");

        if (res.data.role === "admin") navigate("/admin/");
        else navigate("/");
      } catch (err) {
        toast.error(
          err?.response?.data?.message ||
            "Google sign up failed. Please try again."
        );
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => toast.error("Google sign up failed. Please try again."),
  });

  async function signup(e) {
    e?.preventDefault();

    const fn = firstName.trim();
    const ln = lastName.trim();
    const em = email.trim().toLowerCase();

    if (!fn) return toast.error("First name is required");
    if (!ln) return toast.error("Last name is required");
    if (!em) return toast.error("Email is required");
    if (!password) return toast.error("Password is required");
    if (password.length < 6)
      return toast.error("Password must be at least 6 characters");
    if (password !== confirmPassword) return toast.error("Passwords do not match");

    try {
      setLoading(true);

      await axios.post(API + "/users/", {
        firstName: fn,
        lastName: ln,
        email: em,
        password,
      });

      toast.success("Account created successfully");
      navigate("/login");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to sign up");
    } finally {
      setLoading(false);
    }
  }

  // ---- styles ----
  const card =
    "w-full max-w-[1040px] overflow-hidden rounded-[34px] border border-white/10 bg-white/5 " +
    "shadow-[0_25px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl";

  const input =
    "w-full h-[52px] rounded-2xl border border-white/12 bg-white/6 px-4 text-white " +
    "placeholder:text-white/45 outline-none transition " +
    "focus:border-white/20 focus:ring-2 focus:ring-sky-400/25";

  const primaryBtn =
    "h-[52px] w-full rounded-2xl bg-sky-500 text-white font-black shadow-sm " +
    "hover:opacity-95 active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed";

  const ghostBtn =
    "h-[52px] w-full rounded-2xl border border-white/15 bg-white/5 text-white font-black " +
    "hover:bg-white/10 active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed";

  const label = "text-sm font-extrabold text-white/75";

  return (
    <main className="min-h-screen text-white" style={{ backgroundColor: BRAND }}>
      {/* background decoration */}
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 15% 10%, rgba(56,189,248,0.22), transparent 40%),
              radial-gradient(circle at 85% 25%, rgba(34,197,94,0.12), transparent 45%),
              radial-gradient(circle at 50% 95%, rgba(255,255,255,0.06), transparent 45%)
            `,
          }}
        />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:72px_72px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10">
        <section className={card}>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left panel */}
            <div className="hidden lg:flex flex-col justify-between p-10">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="h-12 w-12 rounded-2xl bg-white/10 p-2 border border-white/10 object-contain"
                  />
                  <div>
                    <p className="text-sm text-white/60 font-bold">Welcome to</p>
                    <h1 className="text-2xl font-black tracking-tight text-white">
                      {APP_NAME}
                    </h1>
                  </div>
                </div>

                <div className="mt-10">
                  <h2 className="text-4xl font-black leading-tight text-white">
                    Create your account.
                  </h2>
                  <p className="mt-4 text-white/70 leading-relaxed">
                    Register to book services, track appointments, and manage your profile securely.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs font-extrabold tracking-wider uppercase text-white/60">
                      Fast
                    </p>
                    <p className="mt-1 font-black">Quick signup</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs font-extrabold tracking-wider uppercase text-white/60">
                      Secure
                    </p>
                    <p className="mt-1 font-black">Protected access</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/75">
                Tip: Use Google to sign up quickly.
              </div>
            </div>

            {/* Right form */}
            <div className="p-8 sm:p-10">
              <div className="lg:hidden flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Logo"
                  className="h-11 w-11 rounded-2xl bg-white/10 p-2 border border-white/10 object-contain"
                />
                <div>
                  <p className="text-xs text-white/60 font-bold">{APP_NAME}</p>
                  <h1 className="text-xl font-black text-white">Create Account</h1>
                </div>
              </div>

              <div className="mt-6 lg:mt-0">
                <h2 className="text-3xl font-black tracking-tight text-white">
                  Create account
                </h2>
                <p className="mt-2 text-white/65">Fill your details to get started.</p>
              </div>

              <form onSubmit={signup} className="mt-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className={label}>First name</label>
                    <input
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className={input}
                      type="text"
                      placeholder="First name"
                      autoComplete="given-name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className={label}>Last name</label>
                    <input
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className={input}
                      type="text"
                      placeholder="Last name"
                      autoComplete="family-name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={label}>Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="you@example.com"
                    className={input}
                    autoComplete="email"
                  />
                </div>

                <div className="space-y-2">
                  <label className={label}>Password</label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Password (min 6 chars)"
                    className={input}
                    autoComplete="new-password"
                  />
                </div>

                <div className="space-y-2">
                  <label className={label}>Confirm password</label>
                  <input
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    type="password"
                    placeholder="Confirm password"
                    className={input}
                    autoComplete="new-password"
                  />
                </div>

                <button type="submit" disabled={loading} className={primaryBtn}>
                  {loading ? "Creating..." : "Sign up"}
                </button>

                <div className="relative py-1">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center">
                    <span
                      className="px-3 text-xs text-white/45"
                      style={{ backgroundColor: BRAND }}
                    >
                      OR
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => googleLogin()}
                  disabled={googleLoading}
                  className={ghostBtn}
                >
                  {googleLoading ? "Connecting..." : "Sign up with Google"}
                </button>

                <p className="text-right text-sm text-white/65 pt-2">
                  Already have an account?{" "}
                  <Link to="/login" className="font-black text-sky-300 hover:text-sky-200 hover:underline">
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}