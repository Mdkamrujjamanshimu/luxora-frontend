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
    <section className="py-4 container px-4">
      {/* Heading */}

      <div className="flex items-center mb-4">
        <h2 className="text-3xl max-[460px]:text-2xl font-semibold">Shop by Category</h2>
      </div>

      {/* Cards */}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories
          .filter((item) => item.name !== "all")
          .map((item) => (
            <div
              key={item.name}
              onClick={() =>
                dispatch({
                  type: "FILTER_BY_CATEGORY",
                  payload: item.name,
                })
              }
              className="group relative h-[260px] overflow-hidden rounded-3xl cursor-pointer shadow-md"
            >
              {/* Image */}

              <Image
                src={
                  categoryImages[item.name] || "/images/categories/default.jpg"
                }
                alt={item.name}
                fill
                className="object-cover duration-500 group-hover:scale-110"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Icon */}

              <div className="absolute bottom-24 left-1/2 -translate-x-1/2">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-amber-600 shadow-lg">
                  {categoryIcons[item.name]}
                </div>
              </div>

              {/* Text */}

              <div className="absolute bottom-8 left-0 right-0 text-center text-white">
                <h3 className="text-2xl font-semibold capitalize">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-200 mt-1">
                  {item.totalProducts}+ Products
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

export default CategorySec;
