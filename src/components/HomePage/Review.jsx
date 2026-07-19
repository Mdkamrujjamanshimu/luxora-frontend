"use client";

import React from "react";
import { LuQuote, LuStar, LuBadgeCheck } from "react-icons/lu";
import { useProductContext } from "@/context/ProductContext";

const avatarGradients = [
  "from-[#C89B5B] to-[#E8C48A]",
  "from-[#8B6914] to-[#C89B5B]",
  "from-[#5C4A2E] to-[#A67C52]",
  "from-[#B8860B] to-[#FFD700]",
];

const Review = () => {
  const { products } = useProductContext();

  const allReviews = products
    .flatMap((product) =>
      (product.reviews ?? []).map((review) => ({
        ...review,
        productTitle: product.title,
      })),
    )
    .slice(0, 4);

  const averageRating =
    allReviews.length > 0
      ? (
          allReviews.reduce((sum, review) => sum + review.rating, 0) /
          allReviews.length
        ).toFixed(1)
      : "5.0";

  return (
    <section className="relative my-5 overflow-hidden bg-[#faf8f4] py-10">
      <div className="pointer-events-none absolute -left-16 top-6 h-48 w-48 rounded-full bg-[#C89B5B]/15 blur-3xl sm:-left-24 sm:top-10 sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -right-12 bottom-0 h-52 w-52 rounded-full bg-[#E8C48A]/20 blur-3xl sm:-right-20 sm:h-80 sm:w-80" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C89B5B]/30 to-transparent" />

      <div className="container relative mx-auto px-4">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14">
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#C89B5B]/20 bg-white/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8B6914] shadow-[0_8px_30px_rgba(200,155,91,0.12)] backdrop-blur-md min-[400px]:px-3.5 min-[400px]:text-[10px] min-[400px]:tracking-[0.28em] sm:mb-5 sm:text-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#C89B5B]" />
            Testimonials
          </div>

          <h2
            className="heading-font font-semibold tracking-tight text-[#1a1510]"
            style={{ fontSize: "clamp(1.65rem, 4.8vw, 3rem)" }}
          >
            What Our Customers Say
          </h2>

          <p className="body-font mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base">
            Real stories from shoppers who trust Luxora for quality products and
            a seamless experience.
          </p>

          <div className="body-font mt-6 flex w-full flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 md:gap-4">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-black/5 bg-white/80 px-3.5 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-sm sm:px-4">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <LuStar
                    key={i}
                    className="h-3.5 w-3.5 fill-[#C89B5B] text-[#C89B5B] sm:h-4 sm:w-4"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#1a1510]">
                {averageRating}
              </span>
              <span className="text-xs text-gray-500 sm:text-sm">
                average rating
              </span>
            </div>

            <div className="inline-flex items-center justify-center rounded-2xl border border-black/5 bg-white/80 px-3.5 py-2.5 text-xs text-gray-600 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-sm sm:px-4 sm:text-sm">
              <span className="font-semibold text-[#1a1510]">
                {allReviews.length}+
              </span>
              <span className="ml-1.5">verified reviews</span>
            </div>
          </div>
        </div>

        {/* Cards */}
        {allReviews.length > 0 ? (
          <>
            <p className="body-font mb-3 text-center text-xs text-gray-400 sm:hidden">
              Swipe to explore reviews
            </p>

            <div
              className="
                flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3
                [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0
                lg:gap-6 xl:grid-cols-4
              "
            >
              {allReviews.map((review, index) => (
                <article
                  key={`${review.reviewerName}-${index}`}
                  className={`
                    group relative flex h-full w-[min(88vw,360px)] shrink-0 snap-center flex-col
                    overflow-hidden rounded-[22px] border border-white/80 bg-white/75
                    p-4 shadow-[0_10px_40px_rgba(15,15,15,0.06)] backdrop-blur-xl
                    transition-all duration-500
                    hover:border-[#C89B5B]/25 hover:shadow-[0_24px_60px_rgba(200,155,91,0.18)]
                    motion-safe:hover:-translate-y-2
                    min-[400px]:rounded-[24px] min-[400px]:p-5
                    sm:w-auto sm:shrink sm:rounded-[26px] sm:p-6
                    lg:rounded-[28px] lg:p-7
                    ${index % 2 === 1 ? "sm:mt-5 lg:mt-7 xl:mt-0" : ""}
                  `}
                >
                  <div className="pointer-events-none absolute -right-2 -top-2 text-[#C89B5B]/10 transition-transform duration-500 group-hover:scale-110 group-hover:text-[#C89B5B]/15 sm:-right-3 sm:-top-3">
                    <LuQuote className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" />
                  </div>

                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C89B5B] via-[#E8C48A] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
                      <div className="inline-flex items-center gap-0.5 rounded-full bg-[#C89B5B]/10 px-2.5 py-1 sm:gap-1 sm:px-3 sm:py-1.5">
                        {[...Array(5)].map((_, i) => (
                          <LuStar
                            key={i}
                            className={`h-3 w-3 min-[400px]:h-3.5 min-[400px]:w-3.5 sm:h-4 sm:w-4 ${
                              i < review.rating
                                ? "fill-[#C89B5B] text-[#C89B5B]"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>

                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-emerald-700 min-[400px]:px-2.5 min-[400px]:py-1 min-[400px]:text-[10px] min-[400px]:tracking-[0.16em]">
                        Verified
                      </span>
                    </div>

                    <p className="body-font flex-1 text-sm leading-7 text-gray-600 min-[400px]:text-[15px] min-[400px]:leading-8">
                      &ldquo;{review.comment}&rdquo;
                    </p>

                    {review.productTitle && (
                      <p className="body-font mt-3 line-clamp-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#C89B5B] min-[400px]:mt-4 min-[400px]:line-clamp-1 min-[400px]:text-xs min-[400px]:tracking-[0.14em]">
                        {review.productTitle}
                      </p>
                    )}

                    <div className="mt-5 flex items-center gap-3 border-t border-dashed border-gray-200/80 pt-4 sm:mt-6 sm:gap-4 sm:pt-5">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-[0_8px_20px_rgba(200,155,91,0.35)] ring-2 ring-white sm:h-12 sm:w-12 sm:rounded-2xl sm:text-base ${avatarGradients[index % avatarGradients.length]}`}
                      >
                        {review.reviewerName.charAt(0)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <h4 className="truncate text-sm font-semibold text-[#1a1510] sm:text-base">
                            {review.reviewerName}
                          </h4>
                          <LuBadgeCheck className="h-4 w-4 shrink-0 text-emerald-500 sm:h-[18px] sm:w-[18px]" />
                        </div>
                        <p className="body-font text-xs text-gray-500 sm:text-sm">
                          Verified Customer
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-[22px] border border-dashed border-[#C89B5B]/30 bg-white/60 px-4 py-12 text-center backdrop-blur-sm sm:rounded-[28px] sm:px-6 sm:py-16">
            <p className="body-font text-sm text-gray-500 sm:text-base">
              Customer reviews will appear here once products are loaded.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Review;
