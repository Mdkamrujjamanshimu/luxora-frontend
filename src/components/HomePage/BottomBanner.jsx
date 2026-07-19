import React from "react";

const slides = [
  {
    id: 1,
    tag: "luxury living",
    title: "designed for comfort, Made for life",
    subtitle: "premium furniture collection for your dream space.",
    image: "/images/hero/furniture.png",
    btn: "Explore furniture",
  },
  {
    id: 2,
    tag: "fresh & healthy",
    title: "quality groceries, delivered fresh",
    subtitle: "Handpicked essentials for a healthy lifestyle.",
    image: "/images/hero/grocery.png",
    btn: "shop groceries",
  },
];

const BottomBanner = () => {
  return (
    <div className="container mx-auto grid gap-4 px-3 sm:px-4 md:grid-cols-2">
      {slides.map((slide) => (
        <section
          key={slide.id}
          className="group relative isolate flex min-h-[240px] w-full items-center overflow-hidden rounded-[24px] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.12)] sm:min-h-[260px] md:min-h-[280px] lg:min-h-[300px]"
        >
          <img
            src={slide.image}
            alt={slide.tag}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(10,10,10,0.94)_0%,rgba(10,10,10,0.72)_45%,rgba(10,10,10,0.28)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,155,91,0.24),transparent_36%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

          <div className="relative z-10 flex w-full items-center p-4 sm:p-6 md:p-7 lg:p-8 xl:p-10">
            <div className="w-full max-w-[92%] text-white sm:max-w-[85%] md:max-w-[80%] lg:max-w-[75%]">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#E8C48A] shadow-[0_8px_30px_rgba(0,0,0,0.15)] backdrop-blur-md sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[10px]">
                {slide.tag}
              </div>

              <h2 className="text-xl font-semibold uppercase leading-[1.04] tracking-[-0.03em] text-white sm:text-2xl md:text-[1.7rem] lg:text-[2rem]">
                {slide.title}
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-200/95 sm:mt-3 sm:text-[15px]">
                {slide.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5">
                <button className="rounded-full bg-[#C89B5B] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d8a762] hover:shadow-[0_12px_30px_rgba(200,155,91,0.28)] active:scale-95 sm:px-4 sm:py-2.5 sm:text-sm">
                  {slide.btn}
                </button>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default BottomBanner;
