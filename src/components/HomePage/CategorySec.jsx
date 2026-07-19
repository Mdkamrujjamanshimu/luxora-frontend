"use client";

import Image from "next/image";
import {
  LuShoppingBag,
  LuSparkles,
  LuSofa,
  LuShoppingBasket,
  LuGrid2X2,
} from "react-icons/lu";

import { useProductContext } from "@/context/ProductContext";

const categoryImages = {
  beauty: "/images/categories/beautyCategory.png",
  fragrances: "/images/categories/fragrancesCategory.png",
  furniture: "/images/categories/furnitureCategory.png",
  groceries: "/images/categories/groceryCategory.png",
};

const categoryIcons = {
  beauty: <LuSparkles size={26} />,
  fragrances: <LuShoppingBag size={26} />,
  furniture: <LuSofa size={26} />,
  groceries: <LuShoppingBasket size={26} />,
};

const CategorySec = () => {
  const { categories, dispatch } = useProductContext();

  return (
    <section className="relative overflow-hidden py-10">
      <div className="pointer-events-none absolute -left-16 top-8 h-48 w-48 rounded-full bg-[#C89B5B]/15 blur-3xl sm:-left-24 sm:top-12 sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -right-16 bottom-4 h-48 w-48 rounded-full bg-[#E8C48A]/15 blur-3xl sm:-right-24 sm:bottom-6 sm:h-72 sm:w-72" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-5 lg:px-6">
        <div className="mb-8 max-w-2xl text-center sm:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-white/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8B6914] shadow-[0_8px_30px_rgba(200,155,91,0.1)] backdrop-blur-md sm:text-xs">
            luxury categories
          </div>

          <h2 className="heading-font text-3xl font-semibold tracking-tight text-[#1a1510] sm:text-4xl lg:text-5xl">
            Shop by Category
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Explore premium product families designed for style, comfort, and
            everyday ease.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {categories
            .filter((item) => item.name !== "all")
            .map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() =>
                  dispatch({
                    type: "FILTER_BY_CATEGORY",
                    payload: item.name,
                  })
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-black/[0.04] bg-white/85 shadow-[0_10px_40px_rgba(15,15,15,0.06)] backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(200,155,91,0.16)] focus:outline-none focus:ring-2 focus:ring-[#C89B5B]/30"
              >
                <div className="relative h-52 overflow-hidden sm:h-56">
                  <Image
                    src={
                      categoryImages[item.name] ||
                      "/images/categories/default.jpg"
                    }
                    alt={item.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                </div>

                <div className="relative flex-1 px-4 pb-5 pt-5 sm:px-5 sm:pb-6">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1a1510] shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-sm sm:text-xs">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#C89B5B]/10 text-[#C89B5B] shadow-sm">
                      {categoryIcons[item.name]}
                    </span>
                    {item.name}
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xl font-semibold text-[#1a1510] capitalize sm:text-2xl">
                        {item.name}
                      </p>
                      <p className="mt-1 text-sm text-gray-500 sm:text-base">
                        {item.totalProducts}+ products
                      </p>
                    </div>

                    <span className="inline-flex w-full items-center justify-center rounded-full border border-[#C89B5B]/25 bg-[#C89B5B]/10 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[#8B6914] shadow-sm sm:w-auto">
                      Browse
                    </span>
                  </div>
                </div>
              </button>
            ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySec;
