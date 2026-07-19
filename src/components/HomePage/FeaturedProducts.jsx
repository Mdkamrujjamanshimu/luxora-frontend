"use client";

import { useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuSparkles,
  LuArrowRight,
} from "react-icons/lu";

import "swiper/css";

import { useProductContext } from "@/context/ProductContext";
import ProductCard from "./ProductCard";

const PRODUCT_LIMIT = 12;

const FeaturedProducts = () => {
  const { products, isLoading, isError } = useProductContext();
  const [activeCategory, setActiveCategory] = useState("all");
  const [swiper, setSwiper] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const allCategories = useMemo(
    () => ["all", ...new Set(products.map((item) => item.category))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((item) => item.category === activeCategory);
  }, [products, activeCategory]);

  const displayProducts = filteredProducts.slice(0, PRODUCT_LIMIT);
  const hasMoreProducts = filteredProducts.length > PRODUCT_LIMIT;

  const updateNavState = (instance) => {
    setIsBeginning(instance.isBeginning);
    setIsEnd(instance.isEnd);
  };

  const navButtonClass = (disabled) =>
    `flex h-10 w-10 items-center justify-center rounded-2xl border border-black/5 bg-white/95 text-[#1a1510] shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-300 sm:h-11 sm:w-11 ${
      disabled
        ? "cursor-not-allowed opacity-35"
        : "hover:border-[#C89B5B]/30 hover:bg-white hover:text-[#C89B5B] hover:shadow-[0_12px_30px_rgba(200,155,91,0.18)] active:scale-95"
    }`;

  return (
    <section className="relative overflow-hidden py-10 my-5">
      <div className="pointer-events-none absolute -right-16 top-8 h-56 w-56 rounded-full bg-[#C89B5B]/10 blur-3xl sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-[#E8C48A]/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C89B5B]/25 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-5 lg:px-6">
        {/* Header */}
        <div className="mb-8 max-w-2xl lg:mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-white/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8B6914] shadow-[0_8px_30px_rgba(200,155,91,0.1)] backdrop-blur-md sm:text-xs">
            <LuSparkles className="h-3.5 w-3.5 text-[#C89B5B]" />
            Curated picks
          </div>

          <h2
            className="heading-font font-semibold tracking-tight text-[#1a1510]"
            style={{ fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)" }}
          >
            Featured Products
          </h2>

          <p className="body-font mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Handpicked favorites across every category — premium quality,
            trending now, and ready to ship.
          </p>

          {!isLoading && !isError && (
            <p className="body-font mt-3 text-xs font-medium uppercase tracking-[0.14em] text-[#C89B5B] sm:text-sm">
              Showing {displayProducts.length}
              {hasMoreProducts ? ` of ${filteredProducts.length}` : ""} products
              {activeCategory !== "all" && (
                <span className="text-gray-500"> in {activeCategory}</span>
              )}
            </p>
          )}
        </div>

        {/* Category tabs */}
        <div className="relative mb-8 lg:mb-10">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#F8F5F0] to-transparent sm:w-8" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#F8F5F0] to-transparent sm:w-8" />

          <div
            role="tablist"
            aria-label="Product categories"
            className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain rounded-[20px] border border-black/[0.04] bg-white/45 p-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2.5 sm:rounded-[24px] sm:p-2.5"
          >
            {allCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`body-font flex shrink-0 snap-start items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium capitalize transition-all duration-300 sm:px-4 sm:py-2.5 ${
                    isActive
                      ? "bg-[#C89B5B] text-white shadow-[0_10px_25px_rgba(200,155,91,0.35)]"
                      : "border border-transparent bg-white/70 text-gray-600 hover:border-[#C89B5B]/20 hover:bg-white hover:text-[#1a1510]"
                  }`}
                >
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Products carousel */}
        <div className="relative">
          {isLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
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
              <p className="body-font text-sm text-gray-600 sm:text-base">
                Unable to load products right now. Please refresh and try again.
              </p>
            </div>
          ) : displayProducts.length > 0 ? (
            <div
              key={activeCategory}
              className="animate-[fadeIn_0.35s_ease-out]"
            >
              <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
                <p className="body-font text-xs text-gray-400">
                  Swipe to browse products
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous products"
                    disabled={isBeginning}
                    onClick={() => swiper?.slidePrev()}
                    className={navButtonClass(isBeginning)}
                  >
                    <LuChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next products"
                    disabled={isEnd}
                    onClick={() => swiper?.slideNext()}
                    className={navButtonClass(isEnd)}
                  >
                    <LuChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="relative lg:px-3 xl:px-4">
                <button
                  type="button"
                  aria-label="Previous products"
                  disabled={isBeginning}
                  onClick={() => swiper?.slidePrev()}
                  className={`absolute -left-1 top-[38%] z-20 hidden -translate-y-1/2 lg:flex xl:-left-2 ${navButtonClass(isBeginning)}`}
                >
                  <LuChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  aria-label="Next products"
                  disabled={isEnd}
                  onClick={() => swiper?.slideNext()}
                  className={`absolute -right-1 top-[38%] z-20 hidden -translate-y-1/2 lg:flex xl:-right-2 ${navButtonClass(isEnd)}`}
                >
                  <LuChevronRight size={20} />
                </button>

                <Swiper
                  key={activeCategory}
                  watchOverflow
                  grabCursor
                  onSwiper={(instance) => {
                    setSwiper(instance);
                    updateNavState(instance);
                  }}
                  onSlideChange={updateNavState}
                  onReachBeginning={updateNavState}
                  onReachEnd={updateNavState}
                  onResize={updateNavState}
                  spaceBetween={14}
                  slidesPerView={1.12}
                  breakpoints={{
                    400: {
                      slidesPerView: 1.55,
                      spaceBetween: 14,
                    },
                    640: {
                      slidesPerView: 2.15,
                      spaceBetween: 16,
                    },
                    768: {
                      slidesPerView: 2.4,
                      spaceBetween: 18,
                    },
                    1024: {
                      slidesPerView: 3,
                      spaceBetween: 20,
                    },
                    1280: {
                      slidesPerView: 4,
                      spaceBetween: 22,
                    },
                    1536: {
                      slidesPerView: 5,
                      spaceBetween: 24,
                    },
                  }}
                  className="featured-products-swiper !overflow-hidden px-0.5 pb-1"
                >
                  {displayProducts.map((product) => (
                    <SwiperSlide key={product.id} className="!h-auto py-1">
                      <ProductCard product={product} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {hasMoreProducts && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    className="body-font group inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/25 bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#8B6914] shadow-[0_8px_24px_rgba(200,155,91,0.12)] backdrop-blur-sm transition-all duration-300 hover:border-[#C89B5B]/40 hover:bg-white hover:shadow-[0_12px_30px_rgba(200,155,91,0.18)] active:scale-95"
                  >
                    View all {filteredProducts.length} products
                    <LuArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#C89B5B]/30 bg-white/70 px-6 py-14 text-center backdrop-blur-sm sm:py-16">
              <p className="body-font text-sm text-gray-500 sm:text-base">
                No products found in this category. Try another filter.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className="body-font mt-4 rounded-full bg-[#C89B5B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#d8a762] hover:shadow-[0_12px_30px_rgba(200,155,91,0.28)] active:scale-95"
              >
                View all products
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
