"use client";
import React from "react";
import { useParams } from "next/navigation";
import { useProductContext } from "@/context/ProductContext";
import ProductGallery from "@/components/ProductDetails/ProductGallery";
import ProductInfoCard from "@/components/ProductDetails/ProductInfoCard";
import ProductHighlights from "@/components/ProductDetails/ProductHighlights";
import RelatedProducts from "@/components/ProductDetails/RelatedProducts";

const Page = () => {
  const { id } = useParams();
  const { products, isLoading } = useProductContext();

  const product = products.find((item) => String(item.id) === String(id));

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-gray-600">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-gray-600">
        Product not found
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#f8f5f0] py-8 sm:py-10 lg:py-14">
      <div className="pointer-events-none absolute -left-16 top-10 h-52 w-52 rounded-full bg-[#C89B5B]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-14 bottom-10 h-60 w-60 rounded-full bg-[#E8C48A]/15 blur-3xl" />

      <div className="container relative mx-auto px-3 sm:px-5 lg:px-6">
        <div className="mb-6 rounded-[24px] border border-white/80 bg-white/70 px-4 py-3 shadow-[0_10px_30px_rgba(18,18,18,0.05)] backdrop-blur-sm sm:mb-8 sm:rounded-[28px] sm:px-5">
          <p className="body-font text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8B6914] sm:text-xs">
            Product Details
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <ProductGallery product={product} />
          <ProductInfoCard product={product} />
        </div>

        <div className="mt-8">
          <ProductHighlights />
        </div>

        <div className="mt-10">
          <RelatedProducts
            products={products}
            currentProductId={id}
            currentCategory={product.category}
          />
        </div>
      </div>
    </section>
  );
};

export default Page;
