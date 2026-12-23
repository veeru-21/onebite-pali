"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin, isAdminAuthenticated } from "@/lib/admin-auth";
import { Lock } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAdminAuthenticated()) {
      router.replace("/admin");
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (loginAdmin(password)) {
      toast.success("Welcome back!");
      router.push("/admin");
    } else {
      toast.error("Incorrect password");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-charcoal px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-heading font-extrabold text-3xl text-white">
            <span className="text-flame">ONE</span>
            <span className="text-cheese">BITE</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 rounded-full bg-flame/10 flex items-center justify-center">
              <Lock className="w-5 h-5 text-flame" />
            </div>
          </div>
          <h2 className="text-center font-heading font-semibold text-lg text-charcoal">
            Sign in to manage store
          </h2>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
              placeholder="Enter admin password"
              autoFocus
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <p className="text-xs text-center text-gray-400">
            Default password: <code className="bg-gray-100 px-1 rounded">onebite@2024</code>
          </p>
        </form>
      </div>
    </div>
  );
}
