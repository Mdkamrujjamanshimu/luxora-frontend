"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FiCheckCircle, FiPackage } from "react-icons/fi";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const OrderSuccessPage = () => {
  const [orderId, setOrderId] = useState("LX-000000");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const nextOrderId = params.get("orderId") || "LX-000000";
    setOrderId(nextOrderId);

    const savedOrders = JSON.parse(
      localStorage.getItem("luxora_orders") || "[]",
    );
    const matchedOrder = savedOrders.find((item) => item.id === nextOrderId);
    setOrder(matchedOrder || null);
  }, []);

  const orderSummary = useMemo(() => {
    if (!order) {
      return {
        items: [],
        subtotal: 0,
        shipping: 0,
        total: 0,
      };
    }

    return {
      items: order.items || [],
      subtotal: order.subtotal || 0,
      shipping: order.shipping || 0,
      total: order.total || 0,
    };
  }, [order]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-10 text-[#1A1510]">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-black/5 bg-white/95 p-8 shadow-[0_25px_70px_rgba(15,15,15,0.06)] sm:p-12">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F4E8D5] text-[#C89B5B]">
          <FiCheckCircle className="text-4xl" />
        </div>

        <p className="mt-6 text-center text-sm uppercase tracking-[0.32em] text-[#C89B5B]">
          Order Confirmed
        </p>
        <h1 className="mt-3 text-center text-3xl font-semibold sm:text-4xl">
          Thank you for your purchase
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-gray-600 sm:text-base">
          Your order has been successfully placed. We have recorded the purchase
          and prepared your premium delivery experience.
        </p>

        <div className="mt-8 rounded-[1.5rem] border border-black/5 bg-[#FFF8EC] p-5 text-left">
          <div className="flex items-center gap-3 text-[#8B6914]">
            <FiPackage className="text-xl" />
            <p className="text-sm font-semibold uppercase tracking-[0.22em]">
              Order ID
            </p>
          </div>
          <p className="mt-2 text-2xl font-semibold text-[#1A1510]">
            {orderId}
          </p>
        </div>

        <div className="mt-8 rounded-[1.5rem] border border-black/5 bg-white p-5 text-left shadow-[0_10px_30px_rgba(18,18,18,0.05)]">
          <p className="text-xs uppercase tracking-[0.24em] text-[#8B6914]">
            Order summary
          </p>
          <div className="mt-4 space-y-3">
            {orderSummary.items.map((item) => (
              <div
                key={`${orderId}-${item.id}`}
                className="flex items-center justify-between rounded-[1rem] bg-[#FAF8F3] px-4 py-3 text-sm"
              >
                <span>
                  {item.name} × {item.amount}
                </span>
                <span>{currency.format(item.price * item.amount)}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2 text-sm text-gray-700">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{currency.format(orderSummary.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>{currency.format(orderSummary.shipping)}</span>
            </div>
            <div className="flex items-center justify-between rounded-[1rem] bg-[#1A1510] px-4 py-3 text-base font-semibold text-white">
              <span>Total</span>
              <span>{currency.format(orderSummary.total)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/orders"
            className="rounded-full bg-[#1A1510] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C89B5B] hover:text-[#1A1510]"
          >
            View My Orders
          </Link>
          <Link
            href="/shop"
            className="rounded-full border border-[#C89B5B] bg-[#F9F5EE] px-6 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#F2E6CC]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
};

export default OrderSuccessPage;
