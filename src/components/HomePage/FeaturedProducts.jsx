"use client";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import "swiper/css";
import "swiper/css/navigation";

import { useProductContext } from "@/context/ProductContext";
import ProductCard from "./ProductCard";

const FeaturedProducts = () => {
  const { products } = useProductContext();
  const [activeCategory, setActiveCategory] = useState("all");
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // Get all categories
  const allCategories = [
    "all",
    ...new Set(products.map((item) => item.category)),
  ];

  // Filter products based on category
  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((item) => item.category === activeCategory);

  return (
    <section className="py-12 container px-4">
      {/* Header */}
      <div className="flex items-center mb-8">
        <h2 className="text-3xl max-[460px]:text-2xl font-semibold">
          Featured Products
        </h2>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {allCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`capitalize px-4 py-2 text-sm font-medium whitespace-nowrap rounded-lg transition ${
              activeCategory === category
                ? "bg-amber-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Carousel */}
      <div className="relative">
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            400: {
              slidesPerView: 2,
            },
            600: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
            1280: {
              slidesPerView: 5,
            },
          }}
          className="featured-products-swiper"
        >
          {filteredProducts.slice(0, 12).map((product) => {
            return (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Navigation Buttons */}
        <button
          ref={prevRef}
          className="absolute -left-4 top-1/3 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
        >
          <LuChevronLeft size={20} />
        </button>
        <button
          ref={nextRef}
          className="absolute -right-4 top-1/3 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
        >
          <LuChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default FeaturedProducts;
