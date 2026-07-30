"use client";

import { useState, useEffect } from "react";
import {
  LuHeart,
  LuShieldCheck,
  LuShoppingBag,
  LuStar,
  LuTruck,
  LuMinus,
  LuPlus,
} from "react-icons/lu";
import { useCartContext } from "@/context/CartContext.jsx";
import { useToast } from "@/context/ToastContext.jsx";

const ProductInfoCard = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart, cart, setItemAmount } = useCartContext();
  const { showToast } = useToast();
  const stock = Math.max(1, Number(product?.stock) || 10);
  const originalPrice = product?.originalPrice || product?.price * 1.3;
  const discount = Math.round(
    ((originalPrice - product?.price) / originalPrice) * 100,
  );
  const isLowStock = stock <= 5;

  const totalPrice = (product?.price || 0) * quantity;

  const updateQuantity = (nextQuantity) => {
    if (nextQuantity <= 1) {
      setQuantity(1);
      // sync to cart if exists
      const id = product?.id ?? product?._id ?? product?.slug ?? product?.title;
      const existing = cart?.find((item) => item.id === id);
      if (existing) setItemAmount(id, 1);
      return;
    }

    if (nextQuantity >= stock) {
      setQuantity(stock);
      const id = product?.id ?? product?._id ?? product?.slug ?? product?.title;
      const existing = cart?.find((item) => item.id === id);
      if (existing) setItemAmount(id, stock);
      return;
    }

    setQuantity(nextQuantity);
    const id = product?.id ?? product?._id ?? product?.slug ?? product?.title;
    const existing = cart?.find((item) => item.id === id);
    if (existing) {
      setItemAmount(id, Math.max(1, Math.min(nextQuantity, stock)));
    }
  };

  // Sync local selector with cart if item already present
  useEffect(() => {
    const id = product?.id ?? product?._id ?? product?.slug ?? product?.title;
    const existing = cart?.find((item) => item.id === id);
    if (existing) {
      setQuantity(Math.max(1, Math.min(existing.amount, stock)));
    }
  }, [cart, product, stock]);

  return (
    <div className="rounded-[30px] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,243,235,0.96))] p-4 shadow-[0_18px_60px_rgba(18,18,18,0.08)] backdrop-blur-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-[#F4E8D5] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B6914]">
          {product?.category}
        </span>
        <button className="rounded-full border border-[#e8ddcc] p-2.5 text-[#1a1510] transition hover:bg-[#f7f1ea]">
          <LuHeart size={18} />
        </button>
      </div>

      <h1 className="heading-font mb-2 text-2xl font-semibold text-[#1a1510] sm:text-3xl lg:text-4xl">
        {product?.title}
      </h1>

      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-gray-600 sm:gap-3 sm:text-sm">
        <div className="flex items-center gap-1 text-[#C89B5B]">
          <LuStar size={16} className="fill-current" />
          <span className="font-semibold text-[#1a1510]">
            {product?.rating || 4.8}
          </span>
        </div>
        <span>•</span>
        <span>{product?.reviews?.length || 28} verified reviews</span>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            isLowStock
              ? "bg-amber-50 text-amber-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {isLowStock ? `Only ${stock} left` : "In stock"}
        </span>
      </div>

      <div className="mb-5 flex flex-wrap items-end gap-2 sm:gap-3">
        <span className="text-2xl font-bold text-[#1a1510] sm:text-3xl lg:text-4xl">
          ${product?.price?.toFixed?.(2) || "0.00"}
        </span>
        <span className="mb-1 text-xs text-gray-400 line-through sm:text-sm">
          ${originalPrice.toFixed(2)}
        </span>
        <span className="mb-1 rounded-full bg-[#C89B5B]/12 px-2.5 py-1 text-[11px] font-semibold text-[#8B6914] sm:text-xs">
          -{discount}%
        </span>
      </div>

      <p className="body-font mb-6 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
        {product?.description}
      </p>

      <div className="mb-6 flex flex-col gap-3 rounded-[20px] border border-[#efe6d8] bg-white/70 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-[#1a1510]">Quantity</span>
          {/* quantity selector */}
          <div className="flex items-center gap-2 rounded-full border border-[#e8ddcc] bg-[#f7f1ea] p-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(quantity - 1)}
              className="rounded-full p-2 text-[#1a1510] transition hover:bg-white"
            >
              <LuMinus size={15} />
            </button>
            <span className="min-w-8 text-center text-sm font-semibold text-[#1a1510]">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(quantity + 1)}
              disabled={quantity >= stock}
              className="rounded-full p-2 text-[#1a1510] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <LuPlus size={15} />
            </button>
          </div>
        </div>
        <span className="text-sm font-semibold text-[#8B6914] sm:text-right">
          Stock: {stock} • Total: ${totalPrice.toFixed(2)}
        </span>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <button
          onClick={() => {
            const id =
              product?.id ?? product?._id ?? product?.slug ?? product?.title;
            const existing = cart?.find((item) => item.id === id);
            if (existing) {
              setItemAmount(id, quantity);
            } else {
              addToCart(id, product, quantity);
            }
            setAdded(true);
            showToast(
              `${quantity} × ${product?.title || "Item"} added to cart`,
              { type: "success" },
            );
            setTimeout(() => setAdded(false), 1800);
          }}
          disabled={quantity < 1 || stock <= 0}
          className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition ${
            quantity < 1 || stock <= 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#1a1510] hover:bg-black"
          }`}
        >
          <LuShoppingBag size={18} />
          {added ? "Added" : "Add to Cart"}
        </button>
        <button className="rounded-full border border-[#d9cdb7] bg-[#f8f3eb] px-5 py-3 text-sm font-semibold text-[#1a1510] transition hover:border-[#C89B5B] hover:bg-white">
          Buy Now
        </button>
      </div>

      <div className="grid gap-3 rounded-[22px] bg-[#faf7f2] p-4 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-full bg-white p-2 text-[#C89B5B] shadow-sm">
            <LuShieldCheck size={16} />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1a1510]">
              Premium Quality
            </p>
            <p className="text-xs text-gray-500">
              Carefully selected and curated for everyday elegance.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-full bg-white p-2 text-[#C89B5B] shadow-sm">
            <LuTruck size={16} />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1a1510]">
              Free Shipping
            </p>
            <p className="text-xs text-gray-500">
              2-4 business days across premium orders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfoCard;
