"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  LuArrowLeft,
  LuBadgeCheck,
  LuCompass,
  LuPackageCheck,
  LuSearch,
  LuSlidersHorizontal,
  LuSparkles,
} from "react-icons/lu";
import { useProductContext } from "@/context/ProductContext";
import ProductCard from "@/components/HomePage/ProductCard";

const ShopPage = () => {
  const {
    isLoading,
    isError,
    products,
    categories,
    filteredProductsByCategory,
    dispatch,
  } = useProductContext();

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    dispatch({ type: "FILTER_BY_CATEGORY", payload: "all" });
  }, [dispatch]);

  useEffect(() => {
    dispatch({ type: "FILTER_BY_CATEGORY", payload: activeCategory });
  }, [activeCategory, dispatch]);

  const displayProducts = useMemo(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    const baseProducts = filteredProductsByCategory || [];

    if (!trimmedQuery) {
      return baseProducts;
    }

    return baseProducts.filter((product) => {
      const searchableText = [
        product.title,
        product.category,
        product.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(trimmedQuery);
    });
  }, [filteredProductsByCategory, searchQuery]);

  const heroStats = useMemo(() => {
    const totalProducts = products.length;
    const highlightedCategories = categories.filter(
      (item) => item.name !== "all",
    ).length;

    return {
      totalProducts,
      highlightedCategories,
    };
  }, [products.length, categories]);

  const activeCategoryMeta = useMemo(() => {
    return (
      categories.find((item) => item.name.toLowerCase() === activeCategory) || {
        name: activeCategory,
        totalProducts: displayProducts.length,
      }
    );
  }, [activeCategory, categories, displayProducts.length]);

  const resetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fdf8ef_0%,#f8efe2_45%,#fefcf8_100%)] py-8">
      <div className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-[#C89B5B]/12 blur-3xl sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#E8C48A]/20 blur-3xl sm:h-80 sm:w-80" />

      <div className="container mx-auto px-4 sm:px-5 lg:px-6">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-white/70 px-3 py-1.5 transition hover:border-[#C89B5B]/35 hover:bg-white"
          >
            <LuArrowLeft size={15} />
            Back home
          </Link>
          <span>/</span>
          <span className="text-[#1a1510]">Shop</span>
        </div>

        <div className="rounded-[32px] border border-white/80 bg-white/80 p-4 shadow-[0_20px_80px_rgba(15,15,15,0.06)] backdrop-blur-xl sm:p-6 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-[#FFF8EC] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8B6914] shadow-[0_8px_30px_rgba(200,155,91,0.08)] sm:text-xs">
                <LuSparkles className="h-3.5 w-3.5 text-[#C89B5B]" />
                Luxury storefront
              </div>

              <h1 className="heading-font text-3xl font-semibold tracking-tight text-[#1a1510] sm:text-4xl lg:text-5xl">
                Curated luxury essentials
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
                Explore refined collections for beauty, fragrance, furniture,
                and grocery favorites — all in one elevated shopping experience.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#C89B5B]/20 bg-[#FFF8EC] px-4 py-3 text-sm font-semibold text-[#8B6914] shadow-sm">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#C89B5B]/80">
                    Inventory
                  </div>
                  <div className="mt-1 text-lg text-[#1a1510]">
                    {heroStats.totalProducts}
                  </div>
                </div>
                <div className="rounded-2xl border border-black/[0.05] bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gray-400">
                    Categories
                  </div>
                  <div className="mt-1 text-lg text-[#1a1510]">
                    {heroStats.highlightedCategories}
                  </div>
                </div>
                <div className="rounded-2xl border border-black/[0.05] bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gray-400">
                    View mode
                  </div>
                  <div className="mt-1 text-lg text-[#1a1510]">Luxury</div>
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

        <div className="mt-8 rounded-[30px] border border-black/[0.04] bg-white/75 p-4 shadow-[0_16px_80px_rgba(15,15,15,0.05)] backdrop-blur-sm sm:p-6">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C89B5B]">
                Shop collection
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1a1510] sm:text-3xl">
                Browse our signature range
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.05] bg-white px-3 py-2 text-sm text-gray-600 shadow-sm">
                <LuSearch size={16} className="text-[#8B6914]" />
                Explore all products
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.05] bg-white px-3 py-2 text-sm text-gray-600 shadow-sm">
                <LuSlidersHorizontal size={16} className="text-[#8B6914]" />
                Smart filters
              </div>
            </div>
          </div>

          <div className="mb-6 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => {
                const isActive = item.name.toLowerCase() === activeCategory;

                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveCategory(item.name)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium capitalize transition-all duration-300 ${
                      isActive
                        ? "bg-[#C89B5B] text-white shadow-[0_10px_25px_rgba(200,155,91,0.3)]"
                        : "border border-black/[0.05] bg-white text-gray-600 hover:border-[#C89B5B]/20 hover:text-[#1a1510]"
                    }`}
                  >
                    <span>{item.name}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#F5EBDD] text-[#8B6914]"
                      }`}
                    >
                      {item.totalProducts}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative min-w-[260px] flex-1 sm:min-w-[320px]">
                <LuSearch
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8B6914]"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search products, categories, or styles"
                  className="w-full rounded-full border border-black/[0.05] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1a1510] shadow-sm outline-none transition focus:border-[#C89B5B]/40 focus:ring-2 focus:ring-[#C89B5B]/15"
                />
              </div>

              {(activeCategory !== "all" || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full border border-[#C89B5B]/20 bg-[#FFF8EC] px-3.5 py-2 text-sm font-semibold text-[#8B6914] transition hover:bg-[#F8EDDD]"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.04] bg-[#FFFDF8] px-4 py-3 text-sm text-gray-600">
            <div>
              Showing{" "}
              <span className="font-semibold text-[#1a1510]">
                {displayProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#1a1510]">
                {heroStats.totalProducts}
              </span>{" "}
              premium items
            </div>
            <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#8B6914] shadow-sm">
              {activeCategoryMeta.name.toUpperCase()} collection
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
            <div className="rounded-[24px] border border-dashed border-red-200 bg-white/80 px-6 py-14 text-center backdrop-blur-sm sm:py-16">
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
            <div className="rounded-[24px] border border-dashed border-[#C89B5B]/30 bg-white/80 px-6 py-14 text-center backdrop-blur-sm sm:py-16">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF8EC] text-[#C89B5B]">
                <LuSearch size={22} />
              </div>
              <p className="text-base font-semibold text-[#1a1510]">
                No products matched your search.
              </p>
              <p className="mt-2 text-sm text-gray-600 sm:text-base">
                Try another category or clear the current filters to explore
                more premium picks.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#C89B5B] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(200,155,91,0.28)] transition hover:bg-[#b68849]"
              >
                Reset collection
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ShopPage;
