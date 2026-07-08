import React from "react";
import { LuShoppingCart, LuStar } from "react-icons/lu";
import Image from "next/image";

// Calculate discount percentage
const calculateDiscount = (price, originalPrice) => {
  if (!originalPrice || originalPrice === 0) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

const ProductCard = ({ product }) => {
  const originalPrice = product.originalPrice || product.price * 1.3;
  const discount = calculateDiscount(product.price, originalPrice);

  return (
    <div className="group h-full">
      <div className="flex h-full min-h-[360px] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Product Image Container */}
        <div className="relative mb-3 overflow-hidden bg-gray-100 p-2">
          <div className="aspect-square relative overflow-hidden rounded-xl">
            <Image
              src={product.thumbnail || "/images/placeholder.png"}
              alt={product.title}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />

            {/* Soft overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute left-4 top-4 rounded-full bg-red-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
              -{discount}%
            </div>
          )}

          {/* Add to Cart Button */}
          <button className="absolute bottom-3 right-3 flex items-center justify-center gap-2 rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-gray-900 shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-white md:opacity-0 md:translate-y-3 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            <LuShoppingCart size={16} />
            <span className="hidden md:inline">Add to Cart</span>
          </button>
        </div>

        {/* Product Info */}
        <div className="flex flex-1 flex-col px-4 pb-4">
          {/* Product Title */}
          <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-gray-900 transition-colors duration-300 group-hover:text-amber-600">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="mb-3 flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <LuStar
                  key={i}
                  size={14}
                  className={`${
                    i < Math.round(product.rating || 0)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              ({product.reviews?.length || 0})
            </span>
          </div>

          {/* Price */}
          <div className="mt-auto flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {discount > 0 && (
              <span className="text-sm text-gray-400 line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
