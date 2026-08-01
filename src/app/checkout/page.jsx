"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { useCartContext } from "@/context/CartContext";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const CheckoutPage = () => {
  const router = useRouter();
  const { cart, clearCart } = useCartContext();
  const [isHydrated, setIsHydrated] = useState(false);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    payment: "",
    shipping: "",
  });

  useEffect(() => {
    setIsHydrated(true);

    if (typeof window !== "undefined") {
      const savedSession = JSON.parse(
        sessionStorage.getItem("luxora_session") || "null",
      );
      setCurrentUser(savedSession);

      if (savedSession) {
        setForm((current) => ({
          ...current,
          fullName: savedSession.name || current.fullName,
          email: savedSession.email || current.email,
          phone: savedSession.phone || current.phone,
        }));
      }
    }
  }, []);

  const summary = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.amount,
      0,
    );

    const shipping = subtotal === 0 ? 0 : subtotal < 150 ? 9.99 : 0;
    const total = subtotal + shipping;

    return { subtotal, shipping, total };
  }, [cart]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!cart.length) {
      router.push("/cart");
      return;
    }

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.postalCode.trim() ||
      !form.payment.trim() ||
      !form.shipping.trim()
    ) {
      setError("Please complete all checkout fields before placing the order.");
      return;
    }

    const orderId = `LX-${Date.now().toString().slice(-6)}`;
    const orderPayload = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      },
      address: {
        line: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
      },
      paymentMethod: form.payment,
      shippingMethod: form.shipping,
      items: cart,
      subtotal: summary.subtotal,
      shipping: summary.shipping,
      total: summary.total,
      status: "Processing",
    };

    const existingOrders = JSON.parse(
      localStorage.getItem("luxora_orders") || "[]",
    );

    localStorage.setItem(
      "luxora_orders",
      JSON.stringify([orderPayload, ...existingOrders]),
    );

    clearCart();
    router.push(`/order-success?orderId=${orderId}`);
  };

  if (!isHydrated) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-8 text-[#1A1510]">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-black/5 bg-white/90 p-8 text-center text-sm text-gray-600 shadow-[0_25px_70px_rgba(15,15,15,0.06)]">
          Preparing checkout...
        </div>
      </main>
    );
  }

  if (!currentUser) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-8 text-[#1A1510]">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-black/5 bg-white/90 p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <h1 className="text-3xl font-semibold text-[#1A1510]">
            Sign in to continue checkout
          </h1>
          <p className="mt-4 text-sm leading-7 text-gray-600">
            Your checkout flow is protected for a realistic frontend demo. Log
            in with your registered account or create one first.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login?redirect=/checkout"
              className="rounded-full bg-[#1A1510] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C89B5B] hover:text-[#1A1510]"
            >
              Login
            </Link>
            <Link
              href="/register?redirect=/checkout"
              className="rounded-full border border-[#C89B5B] bg-[#F9F5EE] px-6 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#F2E6CC]"
            >
              Register
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-8 text-[#1A1510]">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-black/5 bg-white/90 p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <h1 className="text-3xl font-semibold text-[#1A1510]">
            Your cart is empty
          </h1>
          <p className="mt-4 text-sm leading-7 text-gray-600">
            Add a few premium picks before opening checkout.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex rounded-full bg-[#1A1510] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C89B5B] hover:text-[#1A1510]"
          >
            Browse products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-8 text-[#1A1510]">
      <div className="mx-auto max-w-6xl">
        <section className="mb-8 rounded-[2rem] border border-black/5 bg-white/90 p-6 shadow-[0_25px_70px_rgba(15,15,15,0.06)] backdrop-blur-sm sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#C89B5B]">
                Checkout
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-[#1A1510] sm:text-4xl">
                Complete your order
              </h1>
            </div>
            <Link
              href="/cart"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C89B5B] bg-[#F9F5EE] px-5 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#F2E6CC]"
            >
              <FiArrowLeft /> Back to cart
            </Link>
          </div>
        </section>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-black/5 bg-white/90 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.05)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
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
                City
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Your city"
                  className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-700 sm:col-span-2">
                Street address
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House number, street name, area"
                  className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                Postal code
                <input
                  name="postalCode"
                  value={form.postalCode}
                  onChange={handleChange}
                  placeholder="Postal code"
                  className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                Shipping method
                <select
                  name="shipping"
                  value={form.shipping}
                  onChange={handleChange}
                  className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
                >
                  <option value="">Choose shipping</option>
                  <option>Express</option>
                  <option>Standard</option>
                  <option>Priority</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
                Payment method
                <select
                  name="payment"
                  value={form.payment}
                  onChange={handleChange}
                  className="rounded-2xl border border-black/10 bg-[#FAF7F2] px-4 py-3 outline-none focus:border-[#C89B5B] focus:ring-2 focus:ring-[#C89B5B]/20"
                >
                  <option value="">Choose payment</option>
                  <option>Card</option>
                  <option>Cash on delivery</option>
                  <option>PayPal</option>
                </select>
              </label>
            </div>

            {error && (
              <div className="mt-6 rounded-[1.2rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div className="mt-8 rounded-[1.5rem] border border-[#F1E6D1] bg-[#FFF8EC] p-4 text-sm text-[#8B6914]">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="mt-0.5 text-lg" />
                <p>
                  Your order will be placed with a frontend demo checkout flow
                  so the UX feels realistic for a portfolio showcase.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-[#1A1510] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C89B5B] hover:text-[#1A1510]"
            >
              Place Order
            </button>
          </form>

          <aside className="rounded-[2rem] border border-black/5 bg-[#1A1510] p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
            <p className="text-xs uppercase tracking-[0.24em] text-white/50">
              Order Summary
            </p>
            <div className="mt-4 space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-[1.2rem] bg-white/5 px-4 py-3 text-sm"
                >
                  <span>
                    {item.name} × {item.amount}
                  </span>
                  <span>{currency.format(item.price * item.amount)}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3 text-sm text-white/80">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{currency.format(summary.subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>
                  {summary.shipping === 0
                    ? "Free"
                    : currency.format(summary.shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-[1.2rem] bg-white/10 px-4 py-3 text-base font-semibold text-white">
                <span>Total</span>
                <span>{currency.format(summary.total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
