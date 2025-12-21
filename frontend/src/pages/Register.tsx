import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerApi } from "../services/api";

/* =========================
   Types
========================= */
type Role = "WAREHOUSE_MANAGER" | "DEALER";

export default function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState<Role>("WAREHOUSE_MANAGER");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    companyName: "",
    managerName: "",
    location: "",
    truckTypes: "",
    serviceAreas: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  /* =========================
     Submit
  ========================= */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload =
        role === "WAREHOUSE_MANAGER"
          ? {
              name: form.name,
              email: form.email,
              password: form.password,
              role,
              companyName: form.companyName,
              managerName: form.managerName,
              location: form.location,
            }
          : {
              name: form.name,
              email: form.email,
              password: form.password,
              role,
              truckTypes: form.truckTypes
                .split(",")
                .map((s) => s.trim()),
              serviceAreas: form.serviceAreas
                .split(",")
                .map((s) => s.trim()),
            };

      await registerApi(payload);
      navigate("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: "url('/src/assets/bg-trucks.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-indigo-950/90" />

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl p-8 animate-fadeInZoom">
        {/* Floating Truck */}
        <div className="absolute -top-6 -right-6 text-3xl animate-float">
          🚚
        </div>

        <h1 className="text-3xl font-bold text-white text-center tracking-tight">
          Create Account
        </h1>
        <p className="mt-2 text-sm text-slate-300 text-center">
          Register as a{" "}
          {role === "WAREHOUSE_MANAGER" ? "Warehouse" : "Dealer"}
        </p>

        {error && (
          <div className="mt-4 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4">
          {/* ROLE */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                       border border-slate-700 focus:outline-none
                       focus:ring-2 focus:ring-indigo-500"
          >
            <option value="WAREHOUSE_MANAGER">Warehouse</option>
            <option value="DEALER">Dealer</option>
          </select>

          {/* NAME */}
          <input
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                       border border-slate-700 placeholder-slate-400
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                       border border-slate-700 placeholder-slate-400
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                       border border-slate-700 placeholder-slate-400
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* WAREHOUSE FIELDS */}
          {role === "WAREHOUSE_MANAGER" && (
            <>
              <input
                placeholder="Company Name"
                required
                value={form.companyName}
                onChange={(e) => update("companyName", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                           border border-slate-700"
              />
              <input
                placeholder="Manager Name"
                required
                value={form.managerName}
                onChange={(e) => update("managerName", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                           border border-slate-700"
              />
              <input
                placeholder="Location"
                required
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                           border border-slate-700"
              />
            </>
          )}

          {/* DEALER FIELDS */}
          {role === "DEALER" && (
            <>
              <input
                placeholder="Truck Types (comma separated)"
                required
                value={form.truckTypes}
                onChange={(e) => update("truckTypes", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                           border border-slate-700"
              />
              <input
                placeholder="Service Areas (comma separated)"
                required
                value={form.serviceAreas}
                onChange={(e) => update("serviceAreas", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white
                           border border-slate-700"
              />
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500
                       transition font-semibold text-white shadow-lg
                       shadow-indigo-600/30 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-slate-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
