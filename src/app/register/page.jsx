"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const RegisterPage = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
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

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.password.trim()
    ) {
      setError("Please complete all account fields.");
      return;
    }

    const existingUsers = JSON.parse(
      localStorage.getItem("luxora_users") || "[]",
    );
    const duplicateUser = existingUsers.find(
      (user) =>
        user.email === form.email.trim() || user.phone === form.phone.trim(),
    );

    if (duplicateUser) {
      setError("An account with this email or phone already exists.");
      return;
    }

    const nextUser = {
      name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password.trim(),
    };

    localStorage.setItem(
      "luxora_users",
      JSON.stringify([nextUser, ...existingUsers]),
    );

    sessionStorage.setItem("luxora_session", JSON.stringify(nextUser));
    window.dispatchEvent(new Event("luxora-session-change"));
    router.push(redirectPath);
  };

  if (!isHydrated) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-10 text-[#1A1510]">
        <div className="mx-auto max-w-md rounded-[2rem] border border-black/5 bg-white/95 p-8 text-center text-sm text-gray-600 shadow-[0_25px_70px_rgba(15,15,15,0.06)]">
          Preparing account setup...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-10 text-[#1A1510]">
      <div className="mx-auto max-w-md rounded-[2rem] border border-black/5 bg-white/95 p-8 shadow-[0_25px_70px_rgba(15,15,15,0.06)]">
        <p className="text-sm uppercase tracking-[0.3em] text-[#C89B5B]">
          Register
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[#1A1510]">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Create a real-looking account and continue the checkout journey with
          your own details.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
            Full name
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
            Phone
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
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
              placeholder="Create a password"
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
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#8B6914]">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;
