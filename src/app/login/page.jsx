"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const LoginPage = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const redirectPath = useMemo(() => {
    if (typeof window === "undefined") return "/orders";

    const nextPath = new URLSearchParams(window.location.search).get(
      "redirect",
    );
    return nextPath || "/orders";
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.identifier.trim() || !form.password.trim()) {
      setError("Please enter your email or phone and password.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("luxora_users") || "[]");
    const matchedUser = users.find(
      (user) =>
        user.email === form.identifier.trim() ||
        user.phone === form.identifier.trim(),
    );

    if (!matchedUser || matchedUser.password !== form.password.trim()) {
      setError("No matching account found. Please register first.");
      return;
    }

    const sessionUser = {
      name: matchedUser.name,
      email: matchedUser.email,
      phone: matchedUser.phone,
    };

    sessionStorage.setItem("luxora_session", JSON.stringify(sessionUser));
    window.dispatchEvent(new Event("luxora-session-change"));
    router.push(redirectPath);
  };

  if (!isHydrated) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-10 text-[#1A1510]">
        <div className="mx-auto max-w-md rounded-[2rem] border border-black/5 bg-white/95 p-8 text-center text-sm text-gray-600 shadow-[0_25px_70px_rgba(15,15,15,0.06)]">
          Preparing login...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-10 text-[#1A1510]">
      <div className="mx-auto max-w-md rounded-[2rem] border border-black/5 bg-white/95 p-8 shadow-[0_25px_70px_rgba(15,15,15,0.06)]">
        <p className="text-sm uppercase tracking-[0.3em] text-[#C89B5B]">
          Login
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[#1A1510]">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Sign in with your own email and password to simulate a real account
          journey for this frontend showcase.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
            Email or phone
            <input
              name="identifier"
              value={form.identifier}
              onChange={handleChange}
              placeholder="you@example.com or +1 (555) 123-4567"
              className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
            />
          </label>

          {error && (
            <div className="rounded-[1rem] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#1A1510] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C89B5B] hover:text-[#1A1510]"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          New here?{" "}
          <Link href="/register" className="font-semibold text-[#8B6914]">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
