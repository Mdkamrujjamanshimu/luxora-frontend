"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    tag: "new collection",
    title: "elevate your everyday live beautifully",
    subtitle:
      "Discover premium selections across beauty and fragrances-all in one place",
    image: "/images/hero/beauty.png",
    btn: "shop now",
  },
  {
    id: 2,
    tag: "premium collection",
    title: "redefine your space live in comfort",
    subtitle:
      "Discover premium furniture collections crafted for style, comfort and durability.",
    image: "/images/hero/furniture.png",
    btn: "shop furniture",
  },
  {
    id: 3,
    tag: "fresh groceries",
    title: "fresh groceries, better living",
    subtitle:
      "Handpicked groceries and daily essentials delivered fresh to your door.",
    image: "/images/hero/grocery.png",
    btn: "shop groceries",
  },
];

const Hero = () => {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      loop
      className="w-full"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id} aria-label={`${slide.tag} slide`}>
          <section className="relative isolate flex h-[65vh] sm:h-[70vh] md:h-[78vh] lg:h-[84vh] xl:h-[90vh] w-full items-center overflow-hidden">
            <img
              src={slide.image}
              alt={slide.tag}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.9)_0%,rgba(8,8,8,0.65)_45%,rgba(8,8,8,0.28)_100%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,155,91,0.22),transparent_38%)]"></div>

            <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-4 py-12 sm:py-16 lg:px-8">
              <div className="grid w-full items-center gap-8 lg:grid-cols-2">
                <div className="max-w-2xl text-white">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f7e8ce] shadow-[0_8px_30px_rgba(0,0,0,0.15)] backdrop-blur-md sm:text-xs">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C89B5B]"></span>
                    {slide.tag}
                  </div>

                  <h1
                    className="max-w-3xl font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-white"
                    style={{ fontSize: "clamp(1.75rem, 4.5vw, 5rem)" }}
                  >
                    {slide.title}
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-gray-200/95 sm:text-base md:text-lg">
                    {slide.subtitle}
                  </p>

                  <div className="mt-6 flex max-[460px]:flex-col gap-3 whitespace-nowrap">
                    <button className="rounded-2xl bg-[#C89B5B] px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-black transition-all duration-300 hover:bg-[#d8a762] hover:shadow-[0_12px_30px_rgba(200,155,91,0.28)] active:scale-95 sm:px-6 sm:py-3 sm:text-base">
                      {slide.btn}
                    </button>
                    <button className="rounded-2xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20 active:scale-95 sm:px-6 sm:py-3 sm:text-base">
                      explore collections
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Hero;
