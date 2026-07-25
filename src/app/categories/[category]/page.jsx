"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  LuArrowLeft,
  LuBadgeCheck,
  LuCompass,
  LuPackageCheck,
  LuSparkles,
} from "react-icons/lu";
import { useProductContext } from "@/context/ProductContext";
import ProductCard from "@/components/HomePage/ProductCard";

const CategoryPage = () => {
  const params = useParams();
  const {
    isLoading,
    isError,
    categories,
    filteredProductsByCategory,
    dispatch,
  } = useProductContext();

  const rawCategory = params?.category
    ? decodeURIComponent(params.category)
    : "all";
  const category = rawCategory.toLowerCase();
  const displayCategory = rawCategory === "all" ? "All" : rawCategory;

  useEffect(() => {
    dispatch({ type: "FILTER_BY_CATEGORY", payload: category });
  }, [category, dispatch]);

  const displayProducts = filteredProductsByCategory || [];
  const selectedCategory = categories.find(
    (item) => item.name.toLowerCase() === category,
  );

  const heroTitle =
    category === "all"
      ? "Curated luxury essentials"
      : `${displayCategory.charAt(0).toUpperCase() + displayCategory.slice(1)} collection`;

  const heroDescription =
    category === "all"
      ? "Browse a refined selection of premium products designed for elevated living, style, and everyday comfort."
      : `Discover elevated ${displayCategory.toLowerCase()} pieces crafted for modern living and timeless taste.`;

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fdf8ef_0%,#f8efe2_45%,#fefcf8_100%)] py-8 sm:py-10 lg:py-14">
      <div className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-[#C89B5B]/12 blur-3xl sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#E8C48A]/20 blur-3xl sm:h-80 sm:w-80" />

      <div className="container mx-auto px-4 sm:px-5 lg:px-6">
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-white/70 px-3 py-1.5 transition hover:border-[#C89B5B]/35 hover:bg-white"
          >
            <LuArrowLeft size={15} />
            Back home
          </Link>
          <span>/</span>
          <span className="text-[#1a1510]">Categories</span>
          <span>/</span>
          <span className="capitalize text-[#8B6914]">{displayCategory}</span>
        </div>

        <div className="rounded-[32px] border border-white/80 bg-white/80 p-4 shadow-[0_20px_80px_rgba(15,15,15,0.06)] backdrop-blur-xl sm:p-6 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-[#FFF8EC] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8B6914] shadow-[0_8px_30px_rgba(200,155,91,0.08)] sm:text-xs">
                <LuSparkles className="h-3.5 w-3.5 text-[#C89B5B]" />
                Luxury collection
              </div>

              <h1 className="heading-font text-3xl font-semibold tracking-tight text-[#1a1510] sm:text-4xl lg:text-5xl">
                {heroTitle}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
                {heroDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-full border border-[#C89B5B]/20 bg-[#FFF8EC] px-4 py-2 text-sm font-medium text-[#8B6914] shadow-sm">
                  {displayProducts.length} premium items
                </div>
                <div className="rounded-full border border-black/[0.04] bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm">
                  {selectedCategory?.totalProducts || displayProducts.length} in
                  this category
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-[#C89B5B]/12 bg-[linear-gradient(135deg,#fffaf3_0%,#f8efe2_100%)] p-4 shadow-[0_16px_60px_rgba(200,155,91,0.12)] sm:p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C89B5B]/15 text-[#C89B5B]">
                  <LuBadgeCheck size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1a1510]">
                    Designed for modern taste
                  </p>
                  <p className="text-sm text-gray-600">
                    Exclusive picks with refined finishing.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: <LuPackageCheck size={18} />,
                    title: "Fast delivery",
                    text: "Premium shipping with careful packaging.",
                  },
                  {
                    icon: <LuCompass size={18} />,
                    title: "Curated discovery",
                    text: "Explore collections that feel effortless and elevated.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-2xl border border-black/[0.04] bg-white/75 p-3"
                  >
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#C89B5B]/10 text-[#C89B5B]">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a1510]">
                        {item.title}
                      </p>
                      <p className="text-sm text-gray-600">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[30px] border border-black/[0.04] bg-white/70 p-4 shadow-[0_16px_80px_rgba(15,15,15,0.05)] backdrop-blur-sm sm:p-6">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C89B5B]">
                Curated assortment
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1a1510] sm:text-3xl">
                {displayCategory} products
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((item) => {
                const isActive = item.name.toLowerCase() === category;

                return (
                  <Link
                    key={item.name}
                    href={`/categories/${item.name}`}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium capitalize transition-all duration-300 ${
                      isActive
                        ? "bg-[#C89B5B] text-white shadow-[0_10px_25px_rgba(200,155,91,0.3)]"
                        : "border border-black/[0.05] bg-white text-gray-600 hover:border-[#C89B5B]/20 hover:text-[#1a1510]"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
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
          ) : displayProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#C89B5B]/30 bg-white/70 px-6 py-14 text-center backdrop-blur-sm sm:py-16">
              <p className="text-sm text-gray-600 sm:text-base">
                No products found in this category. Try another filter.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CategoryPage;
