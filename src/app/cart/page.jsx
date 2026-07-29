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
    <main className="min-h-screen bg-[#F8F5F0] px-4 pb-16 pt-28 text-[#1A1510]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#C89B5B]">
              Shopping Cart
            </p>
            <h1 className="text-3xl font-semibold text-[#1A1510] sm:text-4xl">
              Your curated picks
            </h1>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#8B6914] transition-colors duration-300 hover:text-[#C89B5B]"
          >
            <FiArrowLeft /> Continue shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-[2rem] border border-black/5 bg-white/80 p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)] backdrop-blur md:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EBDD] text-[#C89B5B]">
              <FiShoppingBag className="text-2xl" />
            </div>
            <h2 className="mt-6 text-2xl font-semibold">
              Your cart is feeling a little empty
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-600">
              Explore our latest arrivals and add a few favorites to your bag.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-full bg-[#1A1510] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#C89B5B] hover:text-[#1A1510]"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.45fr_0.75fr]">
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-[1.5rem] border border-black/5 bg-white/70 px-5 py-4 shadow-[0_10px_35px_rgba(0,0,0,0.05)]">
                <p className="text-sm text-gray-600">
                  {cart.length} item{cart.length > 1 ? "s" : ""} selected
                </p>
                <button
                  onClick={clearCart}
                  className="text-sm font-medium text-[#8B6914] transition-colors hover:text-[#C89B5B]"
                >
                  Clear cart
                </button>
              </div>

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-[1.5rem] border border-black/5 bg-white/85 p-4 shadow-[0_15px_40px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={
                        typeof item.image === "string"
                          ? item.image
                          : item.image?.url || "/images/placeholder.png"
                      }
                      alt={item.name}
                      className="h-20 w-20 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {currency.format(item.price)}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#C89B5B]">
                        In stock • {item.stock} left
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center gap-2 rounded-full border border-black/5 bg-[#F8F5F0] p-1">
                      <button
                        onClick={() => decrement(item.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#1A1510] transition-colors hover:bg-white"
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        <FiMinus />
                      </button>
                      <span className="min-w-8 text-center text-sm font-semibold">
                        {item.amount}
                      </span>
                      <button
                        onClick={() => increment(item.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#1A1510] transition-colors hover:bg-white"
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        <FiPlus />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-base font-semibold">
                        {currency.format(item.price * item.amount)}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="mt-2 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-[#C89B5B]"
                      >
                        <FiTrash2 /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-[2rem] border border-black/5 bg-[#1A1510] p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
              <h2 className="text-xl font-semibold">Order summary</h2>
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
                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base font-medium text-white">
                  <span>Total</span>
                  <span>{currency.format(summary.total)}</span>
                </div>
              </div>

              <button className="mt-8 w-full rounded-full bg-[#C89B5B] px-4 py-3 text-sm font-semibold text-[#1A1510] transition-all duration-300 hover:scale-[1.01] hover:bg-[#D9B07A]">
                Proceed to checkout
              </button>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/10 p-4 text-sm leading-7 text-white/70">
                <p className="font-medium text-white">
                  Free shipping on orders over $150.
                </p>
                <p className="mt-2">
                  Secure checkout, easy returns, and fast delivery.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;
