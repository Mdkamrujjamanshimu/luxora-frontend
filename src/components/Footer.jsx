"use client";
import React from "react";
import { LuMail } from "react-icons/lu";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import { useProductContext } from "@/context/ProductContext";

const Footer = () => {
  const { categories } = useProductContext();

  return (
    <footer className="mt-8 w-full bg-[#0B0B0B] text-[#F5F5F5] border-t border-[#1A1A1A] py-14 px-4 max-[420px]:px-2 ">
      <div className="container">
        <div className="w-full flex flex-col gap-3">
          {/* Footer Subscription */}
          <div className="flex max-[890px]:flex-col items-center justify-between gap-8 border-b border-white/5 pb-12 w-full">
            {/* Left Content */}
            <div className="flex w-full gap-5 ">
              <div className="">
                <div className="p-4 rounded-2xl bg-[#C89B5B]/10 border border-[#C89B5B]/20 shadow-[0_0_30px_rgba(200,155,91,0.15)]">
                  <LuMail className="text-3xl text-[#C89B5B]" />
                </div>
              </div>

              <div className="flex flex-col items-start justify-center gap-1">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#C89B5B]">
                  Newsletter
                </p>

                <h2 className="mt-2 text-3xl max-[945px]:text-2xl heading-font font-semibold leading-tight">
                  Subscribe to our Newsletter
                </h2>

                <p className="mt-3 text-sm max-[945px]:text-xs text-neutral-400 max-w-xl">
                  Get
                  <span className="text-[#C89B5B] font-medium">
                    {" "}
                    20% OFF
                  </span>{" "}
                  on your first order and receive exclusive offers, new arrivals
                  and luxury updates directly in your inbox.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <form className="w-full">
              <div className="flex max-[465px]:flex-col items-center gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full py-4 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-neutral-500 outline-none focus:border-[#C89B5B] focus:ring-4 focus:ring-[#C89B5B]/20 transition-all duration-300"
                />

                <button
                  type="submit"
                  className="max-[465px]:w-full py-4 px-8 rounded-xl bg-[#C89B5B] text-black font-semibold tracking-wide cursor-pointer hover:bg-[#D8A762] hover:shadow-lg hover:shadow-[#C89B5B]/20 active:scale-95 transition-all duration-300"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>

          {/* Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pt-4">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="select-none uppercase text-4xl lg:text-3xl font-semibold tracking-widest heading-font text-[#C89B5B] hover:opacity-80 transition"
              >
                Luxora
              </Link>

              <p className="text-sm text-neutral-400 leading-7 max-w-sm">
                Discover timeless elegance with carefully curated beauty,
                fragrances, furniture, and everyday essentials—crafted to
                elevate your lifestyle.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-[#C89B5B]/10 hover:bg-[#C89B5B] hover:scale-110 active:scale-95 transition-all duration-300"
                >
                  <FaFacebookF className="group-hover:text-black transition" />
                </Link>

                <Link
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-[#C89B5B]/10 hover:bg-[#C89B5B] hover:scale-110 active:scale-95 transition-all duration-300"
                >
                  <FaXTwitter className="group-hover:text-black transition" />
                </Link>

                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-[#C89B5B]/10 hover:bg-[#C89B5B] hover:scale-110 active:scale-95 transition-all duration-300"
                >
                  <FaInstagram className="group-hover:text-black transition" />
                </Link>

                <Link
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-[#C89B5B]/10 hover:bg-[#C89B5B] hover:scale-110 active:scale-95 transition-all duration-300"
                >
                  <FaLinkedin className="group-hover:text-black transition" />
                </Link>
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-8 md:gap-10">
              {/* Shop */}
              <div className="capitalize">
                <h3 className="text-lg font-medium mb-5">Shop</h3>

                <ul className="space-y-3 text-sm text-neutral-400">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <Link
                        href={`/categories/${category.name}`}
                        className="hover:text-[#C89B5B] transition-all duration-300 "
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Customer */}
              <div className="capitalize">
                <h3 className="text-lg font-medium mb-5">Customer</h3>

                <ul className="space-y-3 text-sm text-neutral-400">
                  <li>
                    <Link href="/" className="hover:text-[#C89B5B] transition">
                      Contact Us
                    </Link>
                  </li>

                  <li>
                    <Link href="/" className="hover:text-[#C89B5B] transition">
                      FAQs
                    </Link>
                  </li>

                  <li>
                    <Link href="/" className="hover:text-[#C89B5B] transition">
                      Shipping
                    </Link>
                  </li>

                  <li>
                    <Link href="/" className="hover:text-[#C89B5B] transition">
                      Returns
                    </Link>
                  </li>

                  <li>
                    <Link href="/" className="hover:text-[#C89B5B] transition">
                      Track Order
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Company */}
            <div className="capitalize">
              <h3 className="text-lg font-medium mb-5">Company</h3>

              <ul className="space-y-3 text-sm text-neutral-400">
                <li>
                  <Link href="/" className="hover:text-[#C89B5B] transition">
                    About Us
                  </Link>
                </li>

                <li>
                  <Link href="/" className="hover:text-[#C89B5B] transition">
                    Careers
                  </Link>
                </li>

                <li>
                  <Link href="/" className="hover:text-[#C89B5B] transition">
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link href="/" className="hover:text-[#C89B5B] transition">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Payment */}
            <div>
              <h3 className="text-lg font-medium mb-5">Payment Methods</h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-3">
                <Image
                  src="/images/payment/visa.jpg"
                  alt="Visa"
                  width={100}
                  height={50}
                  className="w-full h-12 object-contain bg-white rounded-lg p-2"
                />

                <Image
                  src="/images/payment/master.png"
                  alt="Mastercard"
                  width={100}
                  height={50}
                  className="w-full h-12 object-contain bg-white rounded-lg p-2"
                />

                <Image
                  src="/images/payment/paypal.png"
                  alt="Paypal"
                  width={100}
                  height={50}
                  className="w-full h-12 object-contain bg-white rounded-lg p-2"
                />

                <Image
                  src="/images/payment/apple.png"
                  alt="Apple Pay"
                  width={100}
                  height={50}
                  className="w-full h-12 object-contain bg-white rounded-lg p-2"
                />
              </div>

              <div className="flex items-center gap-3 mt-6">
                <CiLock className="text-2xl text-[#C89B5B]" />

                <p className="text-sm text-neutral-400">100% Secure Payment</p>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
            <p>© {new Date().getFullYear()} Luxora. All Rights Reserved.</p>

            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="hover:text-[#C89B5B] transition"
              >
                Privacy
              </Link>

              <Link href="/terms" className="hover:text-[#C89B5B] transition">
                Terms
              </Link>

              <Link href="/cookies" className="hover:text-[#C89B5B] transition">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
