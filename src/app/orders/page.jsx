"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FiPackage, FiShoppingBag } from "react-icons/fi";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    setIsHydrated(true);

    if (typeof window !== "undefined") {
      const savedSession = JSON.parse(
        sessionStorage.getItem("luxora_session") || "null",
      );
      setAuthUser(savedSession);

      const saved = JSON.parse(localStorage.getItem("luxora_orders") || "[]");
      const scopedOrders = saved.filter((order) => {
        const matchesEmail = order.customer.email === savedSession?.email;
        const matchesPhone = order.customer.phone === savedSession?.phone;
        return matchesEmail || matchesPhone;
      });

      setOrders(scopedOrders);
    }
  }, []);

  const latestOrder = useMemo(() => orders[0] || null, [orders]);

  if (!isHydrated) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-8 text-[#1A1510]">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-black/5 bg-white/90 p-8 text-center text-sm text-gray-600 shadow-[0_25px_70px_rgba(15,15,15,0.06)]">
          Loading your orders...
        </div>
      </main>
    );
  }

  if (!authUser) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-8 text-[#1A1510]">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-black/5 bg-white/90 p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5EBDD] text-[#C89B5B] shadow-sm">
            <FiPackage className="text-3xl" />
          </div>
          <h1 className="mt-6 text-3xl font-semibold text-[#1A1510]">
            Sign in to view orders
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Your order history is stored locally in this demo build, so login
            first to see the full frontend order flow.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login?redirect=/orders"
              className="rounded-full bg-[#1A1510] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C89B5B] hover:text-[#1A1510]"
            >
              Login
            </Link>
            <Link
              href="/register?redirect=/orders"
              className="rounded-full border border-[#C89B5B] bg-[#F9F5EE] px-6 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#F2E6CC]"
            >
              Create account
            </Link>
          </div>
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
                My Orders
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-[#1A1510] sm:text-4xl">
                Order history overview
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Signed in as {authUser.name}
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C89B5B] bg-[#F9F5EE] px-5 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#F2E6CC]"
            >
              <FiShoppingBag /> Continue shopping
            </Link>
          </div>
        </section>

        {orders.length === 0 ? (
          <section className="rounded-[2rem] border border-black/5 bg-white/90 p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5EBDD] text-[#C89B5B] shadow-sm">
              <FiPackage className="text-3xl" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold text-[#1A1510]">
              No orders yet
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Place a demo checkout flow to see your recent orders and summary
              page.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex rounded-full bg-[#1A1510] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C89B5B] hover:text-[#1A1510]"
            >
              Browse products
            </Link>
          </section>
        ) : (
          <div className="space-y-6">
            {latestOrder && (
              <section className="rounded-[1.75rem] border border-[#F1E6D1] bg-[#FFF8EC] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.05)]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B6914]">
                      Latest order
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-[#1A1510]">
                      {latestOrder.id}
                    </h2>
                  </div>
                  <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#8B6914]">
                    {latestOrder.status}
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[1.25rem] bg-white/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                      Total
                    </p>
                    <p className="mt-2 text-lg font-semibold text-[#1A1510]">
                      {currency.format(latestOrder.total)}
                    </p>
                  </div>
                  <div className="rounded-[1.25rem] bg-white/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                      Payment
                    </p>
                    <p className="mt-2 text-lg font-semibold text-[#1A1510]">
                      {latestOrder.paymentMethod}
                    </p>
                  </div>
                  <div className="rounded-[1.25rem] bg-white/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                      Delivery
                    </p>
                    <p className="mt-2 text-lg font-semibold text-[#1A1510]">
                      {latestOrder.shippingMethod}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {orders.map((order) => (
              <article
                key={order.id}
                className="rounded-[1.75rem] border border-black/5 bg-white/90 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.05)]"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[#8B6914]">
                      {order.id}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-[#1A1510]">
                      {order.customer.fullName}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {order.address.line}, {order.address.city}
                    </p>
                  </div>
                  <div className="rounded-full bg-[#F8F3E7] px-4 py-2 text-sm font-semibold text-[#8B6914]">
                    {order.status}
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.id}`}
                      className="flex items-center justify-between rounded-[1.25rem] border border-black/5 bg-[#FAF8F3] px-4 py-3 text-sm"
                    >
                      <span>
                        {item.name} × {item.amount}
                      </span>
                      <span>{currency.format(item.price * item.amount)}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] bg-[#1A1510] px-4 py-4 text-sm text-white">
                  <span>Shipping: {currency.format(order.shipping)}</span>
                  <span>Subtotal: {currency.format(order.subtotal)}</span>
                  <span className="font-semibold">
                    Total: {currency.format(order.total)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default OrdersPage;
