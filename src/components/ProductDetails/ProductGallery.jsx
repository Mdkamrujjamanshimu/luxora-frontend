"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const ProductGallery = ({ product }) => {
  const [activeImage, setActiveImage] = useState(product?.thumbnail);
  const images = product?.images?.length
    ? product.images
    : [product?.thumbnail];

  useEffect(() => {
    setActiveImage(product?.thumbnail || "/images/placeholder.png");
  }, [product?.thumbnail]);

  const mainImage =
    activeImage || product?.thumbnail || "/images/placeholder.png";

  return (
    <div className="grid gap-3 md:grid-cols-[90px_1fr]">
      <div className="order-2 grid grid-cols-3 gap-3 md:order-1 md:grid-cols-1">
        {images.slice(0, 4).map((image, index) => {
          const isActive = mainImage === image;

          return (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(image)}
              className={`relative aspect-square overflow-hidden rounded-[20px] border transition-all duration-300 ${
                isActive
                  ? "border-[#C89B5B] shadow-[0_8px_24px_rgba(200,155,91,0.2)]"
                  : "border-[#e7ddcf] bg-[#f8f3eb] hover:border-[#cdb18a]"
              }`}
            >
              <Image
                src={image || "/images/placeholder.png"}
                alt={`${product?.title || "Product"} view ${index + 1}`}
                fill
                sizes="(max-width: 768px) 30vw, 90px"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>

      <div className="order-1 overflow-hidden rounded-[32px] border border-white/80 bg-[linear-gradient(135deg,#fffdfa_0%,#f5ede0_100%)] shadow-[0_25px_70px_rgba(18,18,18,0.12)] md:order-2">
        <div className="relative aspect-[4/4.6] w-full">
          <Image
            src={mainImage}
            alt={product?.title || "Product image"}
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/30" />

          <div className="absolute left-4 top-4 rounded-full bg-[#C89B5B] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-lg">
            Signature pick
          </div>

          <div className="absolute bottom-4 left-4 rounded-full border border-white/50 bg-white/80 px-3 py-1 text-[11px] font-medium text-[#1a1510] backdrop-blur-sm">
            Luxury collection
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductGallery;
