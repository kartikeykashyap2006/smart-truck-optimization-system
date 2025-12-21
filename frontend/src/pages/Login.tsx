import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  /* =========================
     Redirect after login
  ========================= */
  useEffect(() => {
    if (!loading && user) {
      if (user.role === "WAREHOUSE_MANAGER") {
        navigate("/warehouse");
      } else if (user.role === "DEALER") {
        navigate("/dealer");
      }
    }
  }, [user, loading, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid credentials");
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

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl p-8 animate-fadeInZoom">
        {/* Floating Truck Accent */}
        <div className="absolute -top-6 -right-6 text-3xl animate-float">
          🚚
        </div>

        <h1 className="text-3xl font-bold text-white text-center tracking-tight">
          Smart Truck Optimization
        </h1>
        <p className="mt-2 text-sm text-slate-300 text-center">
          Login to your dashboard
        </p>

        {error && (
          <div className="mt-4 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white border border-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900/60 text-white border border-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition font-semibold text-white shadow-lg shadow-indigo-600/30"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-slate-300">
          New here?{" "}
          <Link
            to="/register"
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}