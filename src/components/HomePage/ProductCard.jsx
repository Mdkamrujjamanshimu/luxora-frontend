import React, { useState } from "react";
import { LuShoppingCart, LuStar } from "react-icons/lu";
import Image from "next/image";
import Link from "next/link";
import { useCartContext } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext.jsx";

const calculateDiscount = (price, originalPrice) => {
  if (!originalPrice || originalPrice === 0) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCartContext();
  const { showToast } = useToast();
  const [isAdded, setIsAdded] = useState(false);
  const originalPrice = product.originalPrice || product.price * 1.3;
  const discount = calculateDiscount(product.price, originalPrice);

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    addToCart(
      product.id,
      {
        ...product,
        title: product.title,
        price: product.price,
        stock: product.stock || 10,
        images: product.images || [
          { url: product.thumbnail || "/images/placeholder.png" },
        ],
      },
      1,
    );

    setIsAdded(true);
    showToast(`1 × ${product.title} added to cart`, { type: "success" });
    setTimeout(() => setIsAdded(false), 1200);
  };

  return (
    <div className="group h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-white/80 bg-white/90 shadow-[0_10px_40px_rgba(15,15,15,0.06)] backdrop-blur-sm transition-all duration-500 hover:border-[#C89B5B]/20 hover:shadow-[0_20px_50px_rgba(200,155,91,0.16)] motion-safe:hover:-translate-y-1.5 sm:rounded-[24px]">
        <div className="relative overflow-hidden bg-[#f5f0e8] p-2.5 sm:p-3">
          <Link href={`/product/${product.id}`} className="block">
            <div className="relative aspect-square overflow-hidden rounded-[18px] sm:rounded-[20px]">
              <Image
                src={product.thumbnail || "/images/placeholder.png"}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </div>

            {product.category && (
              <span className="body-font absolute left-5 top-5 rounded-full border border-white/30 bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md sm:left-6 sm:top-6 sm:text-[11px]">
                {product.category}
              </span>
            )}

            {discount > 0 && (
              <div className="absolute right-5 top-5 rounded-full bg-[#C89B5B] px-2.5 py-1 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(200,155,91,0.4)] sm:right-6 sm:top-6 sm:text-xs">
                -{discount}%
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.title} to cart`}
            className="absolute bottom-4 right-4 flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/90 px-3 py-2 text-xs font-semibold text-[#1a1510] shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-300 hover:bg-white sm:bottom-5 sm:right-5 sm:px-3.5 sm:py-2.5 sm:text-sm md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          >
            <LuShoppingCart size={16} />
            <span className="hidden min-[420px]:inline sm:hidden lg:inline">
              {isAdded ? "Added" : "Add to Cart"}
            </span>
          </button>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="flex flex-1 flex-col px-3.5 pb-4 pt-1 sm:px-4 sm:pb-5"
        >
          <h3 className="body-font mb-2 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-5 text-[#1a1510] transition-colors duration-300 group-hover:text-[#8B6914] sm:min-h-[2.75rem] sm:text-[15px] sm:leading-6">
            {product.title}
          </h3>

          <div className="mb-3 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <LuStar
                  key={i}
                  size={13}
                  className={`sm:h-3.5 sm:w-3.5 ${
                    i < Math.round(product.rating || 0)
                      ? "fill-[#C89B5B] text-[#C89B5B]"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="body-font text-[11px] text-gray-500 sm:text-xs">
              ({product.reviews?.length || 0})
            </span>
          </div>

          <div className="mt-auto flex flex-wrap items-end gap-x-2 gap-y-1">
            <span className="text-base font-bold text-[#1a1510] sm:text-lg">
              ${product.price.toFixed(2)}
            </span>
            {discount > 0 && (
              <span className="body-font text-xs text-gray-400 line-through sm:text-sm">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
