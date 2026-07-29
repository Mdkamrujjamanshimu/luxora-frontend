"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { LuArrowLeft, LuSearchX } from "react-icons/lu";
import { useProductContext } from "@/context/ProductContext";
import ProductCard from "@/components/HomePage/ProductCard";

const SearchClient = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const { products, isLoading, isError } = useProductContext();

  const filteredProducts = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase();

    if (!trimmedQuery) return [];

    return products.filter((product) => {
      const searchableText =
        `${product.title || ""} ${product.description || ""} ${product.category || ""} ${product.brand || ""}`.toLowerCase();
      return searchableText.includes(trimmedQuery);
    });
  }, [products, query]);

  return (
    <section className="min-h-screen bg-[linear-gradient(135deg,#fdf8ef_0%,#f8efe2_45%,#fefcf8_100%)] px-4 py-8 sm:px-5 lg:px-6">
      <div className="container mx-auto">
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-white/70 px-3 py-1.5 transition hover:border-[#C89B5B]/35 hover:bg-white"
          >
            <LuArrowLeft size={15} />
            Back home
          </Link>
          <span>/</span>
          <span className="text-[#1a1510]">Search</span>
        </div>

        <div className="rounded-[32px] border border-white/80 bg-white/80 p-4 shadow-[0_20px_80px_rgba(15,15,15,0.06)] backdrop-blur-xl sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C89B5B]">
                Product discovery
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#1a1510] sm:text-4xl">
                Search results for “{query}”
              </h1>
            </div>
            <div className="rounded-full border border-[#C89B5B]/20 bg-[#FFF8EC] px-4 py-2 text-sm font-medium text-[#8B6914] shadow-sm">
              {filteredProducts.length} match
              {filteredProducts.length === 1 ? "" : "es"}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[...Array(8)].map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-[22px] border border-white/80 bg-white/90 p-3 shadow-[0_10px_40px_rgba(15,15,15,0.05)]"
                >
                  <div className="mb-3 aspect-square animate-pulse rounded-2xl bg-[#ece7df]" />
                  <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-[#ece7df]" />
                  <div className="mb-3 h-3 w-1/2 animate-pulse rounded bg-[#ece7df]" />
                  <div className="h-5 w-1/3 animate-pulse rounded bg-[#ece7df]" />
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-[24px] border border-dashed border-red-200 bg-white/70 px-6 py-14 text-center backdrop-blur-sm sm:py-16">
              <p className="text-sm text-gray-600 sm:text-base">
                Unable to load products right now. Please refresh and try again.
              </p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#C89B5B]/30 bg-white/70 px-6 py-16 text-center backdrop-blur-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF8EC] text-[#C89B5B]">
                <LuSearchX size={24} />
              </div>
              <h2 className="text-xl font-semibold text-[#1a1510]">
                No products matched your search.
              </h2>
              <p className="mt-2 max-w-md text-sm text-gray-600 sm:text-base">
                Try another keyword, category, or brand name to discover more
                premium products.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchClient;
