"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  FiArrowLeft,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
} from "react-icons/fi";
import { useCartContext } from "@/context/CartContext";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const CartPage = () => {
  const { cart, removeItem, increment, decrement, clearCart } =
    useCartContext();

  const summary = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.amount,
      0,
    );
    const shipping = subtotal > 0 && subtotal < 150 ? 9.99 : 0;
    const total = subtotal + shipping;

    return { subtotal, shipping, total };
  }, [cart]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F8F5F0] via-white to-[#F4EDE6] px-4 py-8 text-[#1A1510]">
      <div className="mx-auto max-w-7xl">
        <section className="mb-8 overflow-hidden rounded-[2rem] border border-black/5 bg-white/90 p-6 shadow-[0_25px_70px_rgba(15,15,15,0.06)] backdrop-blur-sm sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-[#C89B5B]">
                Shopping Cart
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight text-[#1A1510] sm:text-4xl">
                Your curated picks
              </h1>
              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                Review your cart and adjust quantities before checkout.
                Everything is saved automatically so you can come back anytime.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C89B5B] bg-[#F9F5EE] px-5 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#F2E6CC]"
              >
                <FiArrowLeft /> Continue shopping
              </Link>
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="rounded-full border border-[#E7D8B9] bg-[#F5EEE5] px-5 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#EAE1D4]"
                >
                  Clear cart
                </button>
              )}
            </div>
          </div>
        </section>

        {cart.length === 0 ? (
          <section className="rounded-[2rem] border border-black/5 bg-white/95 p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)] backdrop-blur-sm md:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5EBDD] text-[#C89B5B] shadow-sm">
              <FiShoppingBag className="text-3xl" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold text-[#1A1510]">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Browse our collections and add your favorites. Your selections
              will be saved here for later.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-full bg-[#1A1510] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#C89B5B] hover:text-[#1A1510]"
            >
              Browse products
            </Link>
          </section>
        ) : (
          <div className="grid gap-8 xl:grid-cols-[1.65fr_0.95fr]">
            <div className="space-y-5">
              <div className="rounded-[1.75rem] border border-black/5 bg-white/80 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.05)] sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-600">
                      {cart.length} item{cart.length > 1 ? "s" : ""} selected
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Adjust quantities and review your order before checkout.
                    </p>
                  </div>
                  <div className="inline-flex rounded-full bg-[#F9F5EE] px-4 py-2 text-sm font-semibold text-[#8B6914]">
                    {currency.format(summary.total)} total
                  </div>
                </div>
              </div>

              {cart.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-5 rounded-[1.75rem] border border-black/5 bg-white/90 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.06)] sm:p-6 lg:grid-cols-[220px_1fr]"
                >
                  <img
                    src={
                      typeof item.image === "string"
                        ? item.image
                        : item.image?.url || "/images/placeholder.png"
                    }
                    alt={item.name}
                    className="h-44 w-full rounded-[1.5rem] object-cover shadow-sm sm:h-full"
                  />

                  <div className="flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-[#1A1510]">
                            {item.name}
                          </h3>
                          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
                            {item.description ??
                              "High-quality selection with premium finishes."}
                          </p>
                        </div>
                        <span className="inline-flex rounded-full bg-[#F4E8D5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6914]">
                          {item.stock} in stock
                        </span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                        <div className="rounded-[1.5rem] border border-black/5 bg-[#F8F5F0] p-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-gray-500">
                            Unit price
                          </p>
                          <p className="mt-2 text-lg font-semibold text-[#1A1510]">
                            {currency.format(item.price)}
                          </p>
                        </div>
                        <div className="rounded-[1.5rem] border border-black/5 bg-[#F8F5F0] p-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-gray-500">
                            Line total
                          </p>
                          <p className="mt-2 text-lg font-semibold text-[#1A1510]">
                            {currency.format(item.price * item.amount)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-black/5 bg-[#F8F5F0] p-1">
                        <button
                          onClick={() => decrement(item.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-[#1A1510] transition-colors hover:bg-white"
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          <FiMinus />
                        </button>
                        <span className="min-w-10 text-center text-sm font-semibold text-[#1A1510]">
                          {item.amount}
                        </span>
                        <button
                          onClick={() => increment(item.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-[#1A1510] transition-colors hover:bg-white"
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          <FiPlus />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#E7D8B9] bg-[#F5EEE5] px-4 py-3 text-sm font-semibold text-[#8B6914] transition hover:bg-[#EAE1D4]"
                        >
                          <FiTrash2 /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside>
              <div className="rounded-[2rem] border border-black/5 bg-[#1A1510] p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] xl:sticky xl:top-28">
                <div className="rounded-[1.5rem] bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/50">
                    Order summary
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    You're almost there — confirm your order and enjoy fast
                    delivery.
                  </p>
                </div>

                <div className="mt-6 space-y-3 text-sm text-white/80">
                  <div className="flex items-center justify-between rounded-[1.5rem] bg-white/5 px-4 py-3">
                    <span>Subtotal</span>
                    <span>{currency.format(summary.subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-[1.5rem] bg-white/5 px-4 py-3">
                    <span>Shipping</span>
                    <span>
                      {summary.shipping === 0
                        ? "Free"
                        : currency.format(summary.shipping)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-[1.5rem] bg-[#FFFFFF0F] px-4 py-4 text-base font-semibold text-white">
                    <span>Total</span>
                    <span>{currency.format(summary.total)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-8 block w-full rounded-full bg-[#C89B5B] px-4 py-3 text-center text-sm font-semibold text-[#1A1510] transition duration-300 hover:bg-[#D9B07A]"
                >
                  Proceed to checkout
                </Link>

                <div className="mt-6 rounded-3xl border border-white/10 bg-white/10 p-5 text-sm leading-7 text-white/75">
                  <p className="font-semibold text-white">
                    Free shipping on orders over $150.
                  </p>
                  <p className="mt-2">
                    Secure checkout, easy returns, and speedy delivery.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;
