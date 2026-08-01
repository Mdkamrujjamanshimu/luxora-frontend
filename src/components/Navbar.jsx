"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { AiOutlineUser, AiOutlineLogout } from "react-icons/ai";
import { IoCartOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { useProductContext } from "@/context/ProductContext";
import { AiOutlineMenu } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";
import { IoIosArrowDown } from "react-icons/io";
import { usePathname, useRouter } from "next/navigation";
import { useCartContext } from "@/context/CartContext";

const Navbar = () => {
  const { products, categories } = useProductContext();
  const { total_item } = useCartContext();
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const headerRef = useRef();
  const pathname = usePathname();
  const router = useRouter();
  const isCategoryPage = pathname.startsWith("/categories");

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return [];

    return products
      .filter((product) => {
        const searchableText =
          `${product.title || ""} ${product.description || ""} ${product.category || ""} ${product.brand || ""}`.toLowerCase();
        return searchableText.includes(query);
      })
      .slice(0, 6);
  }, [products, searchQuery]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) return;

    router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
    setSearchQuery("");
    setShowSearchResults(false);
    setIsSearchOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    const syncSession = () => {
      if (typeof window === "undefined") return;

      const savedSession = JSON.parse(
        sessionStorage.getItem("luxora_session") || "null",
      );
      setCurrentUser(savedSession);
    };

    handleResize();
    syncSession();

    window.addEventListener("resize", handleResize);
    window.addEventListener("storage", syncSession);
    window.addEventListener("luxora-session-change", syncSession);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("luxora-session-change", syncSession);
    };
  }, []);

  const handleLogout = () => {
    if (typeof window === "undefined") return;
    sessionStorage.removeItem("luxora_session");
    setCurrentUser(null);
    window.dispatchEvent(new Event("luxora-session-change"));
    router.push("/");
  };

  return (
    <header>
      <div
        ref={headerRef}
        className="bg-white border-b border-black/5 w-full fixed top-0 left-0 z-50"
      >
        <div className="container flex items-center justify-between px-4 max-[420px]:px-2 py-1">
          {/* Logo */}

          <div className="select-none">
            <Link
              href={"/"}
              className="uppercase text-4xl max-[1024px]:text-3xl font-semibold tracking-widest heading-font text-[#C89B5B] transition-all duration-300 hover:opacity-80 cursor-pointer"
            >
              luxora
            </Link>
          </div>

          {/* Navbar */}

          <nav className="max-[880px]:hidden">
            <ul className="flex items-center justify-between gap-6 capitalize text-[#0f0f0f] text-sm tracking-wide">
              <li
                className={`${pathname === "/" ? "text-[#C89B5B]" : "hover:text-[#C89B5B]"} relative transition-colors duration-300 cursor-pointer p-3`}
              >
                <Link
                  href={"/"}
                  className="relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C89B5B] after:transition-all hover:after:w-full"
                >
                  home
                </Link>
              </li>
              <li
                className={`${pathname === "/shop" ? "text-[#C89B5B]" : "hover:text-[#C89B5B]"} relative transition-colors duration-300 cursor-pointer p-3`}
              >
                <Link
                  href={"/shop"}
                  className="relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C89B5B] after:transition-all hover:after:w-full"
                >
                  shop
                </Link>
              </li>
              <li className="group cursor-pointer p-3 relative">
                <span
                  className={`relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#C89B5B] after:transition-all ${
                    isCategoryPage
                      ? "text-[#C89B5B] after:w-full"
                      : "text-[#0f0f0f] after:w-0 hover:after:w-full"
                  }`}
                >
                  Categories
                </span>
                <ul className="absolute top-11 left-0 opacity-0 translate-y-3 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 bg-white/95 backdrop-blur-xl border border-black/5 rounded-xl shadow-xl p-4">
                  {/* capitalize text-sm p-3 hover:bg-black/5 rounded-sm */}
                  {categories.map((category, index) => (
                    <Link key={index} href={`/categories/${category.name}`}>
                      <li
                        key={index}
                        className="px-10 py-3 capitalize text-[13px] tracking-wide border-t border-black/5 hover:bg-black/[0.02] hover:pl-12 cursor-pointer transition-all duration-300"
                      >
                        {category.name}
                      </li>
                    </Link>
                  ))}
                </ul>
              </li>
              <li
                className={`${pathname === "/orders" ? "text-[#C89B5B]" : "hover:text-[#C89B5B]"} relative transition-colors duration-300 cursor-pointer p-3`}
              >
                <Link
                  href={"/orders"}
                  className="relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C89B5B] after:transition-all hover:after:w-full"
                >
                  orders
                </Link>
              </li>
            </ul>
          </nav>

          {/* Icons */}
          <div className="flex items-center justify-between gap-6 max-[420px]:gap-3">
            {/* Search */}
            <div className="relative max-[550px]:hidden">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="search"
                  name="search"
                  id="search"
                  value={searchQuery}
                  onChange={(event) => {
                    const nextValue = event.target.value;
                    setSearchQuery(nextValue);
                    setShowSearchResults(nextValue.trim().length > 0);
                  }}
                  onFocus={() =>
                    setShowSearchResults(searchQuery.trim().length > 0)
                  }
                  placeholder="Search products..."
                  className="w-56 bg-black/[0.03] border border-black/5 rounded-full px-3 py-1 text-[#0f0f0f] focus:outline-none focus:ring-2 focus:ring-[#C89B5B] transition-all duration-200"
                />
              </form>

              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-black/5 bg-white/95 p-2 shadow-[0_16px_45px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                  <ul className="max-h-72 overflow-y-auto">
                    {searchResults.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={() => {
                            setShowSearchResults(false);
                            setSearchQuery("");
                          }}
                          className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-300 hover:bg-black/[0.03]"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f0e8] text-sm font-semibold text-[#C89B5B]">
                            {product.title?.charAt(0) || "P"}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#1a1510]">
                              {product.title}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {product.category}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/search?q=${encodeURIComponent(searchQuery.trim())}`}
                    onClick={() => {
                      setShowSearchResults(false);
                      setSearchQuery("");
                    }}
                    className="mt-2 block rounded-xl border border-black/5 px-3 py-2 text-center text-sm font-medium text-[#8B6914] transition-colors duration-300 hover:bg-[#FFF8EC]"
                  >
                    View all results
                  </Link>
                </div>
              )}
            </div>
            <div className="hidden max-[550px]:block">
              <span onClick={() => setIsSearchOpen(!isSearchOpen)}>
                <IoSearchOutline className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
              </span>
            </div>
            {/* Authentication */}
            <div className="flex items-center gap-3">
              {currentUser ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="relative"
                  aria-label="Logout"
                >
                  <AiOutlineLogout className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
                </button>
              ) : (
                <Link href={"/login"} className="relative">
                  <AiOutlineUser className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
                </Link>
              )}
            </div>
            {/* Cart */}
            <div className="">
              <Link href={"/cart"} className="relative">
                <IoCartOutline className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
                <span className="absolute -top-2 -right-2 bg-[#C89B5B] text-[#0f0f0f] text-xs font-light rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                  {total_item}
                </span>
              </Link>
            </div>
            {/* Hamburger Menu */}
            <div className="max-[880px]:block hidden">
              <span onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? (
                  <AiOutlineClose className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
                ) : (
                  <AiOutlineMenu className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
                )}
              </span>
            </div>
          </div>
        </div>
        {isSearchOpen && (
          <div className="absolute top-0 left-0 w-full h-full backdrop-blur-sm flex items-start justify-center z-[60]">
            <div className="relative flex w-full flex-col gap-3">
              <div className="flex items-center justify-between gap-4 border border-black/10 bg-white/95 p-2.5 shadow-lg">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex w-full items-center gap-2"
                >
                  <input
                    type="search"
                    name="search"
                    id="mobile-search"
                    autoFocus
                    value={searchQuery}
                    onChange={(event) => {
                      const nextValue = event.target.value;
                      setSearchQuery(nextValue);
                      setShowSearchResults(nextValue.trim().length > 0);
                    }}
                    placeholder="Search products..."
                    className="w-full border-none bg-transparent outline-none text-black transition-all duration-200"
                  />
                  <button type="submit" aria-label="Search products">
                    <IoSearchOutline className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
                  </button>
                </form>
                <button onClick={() => setIsSearchOpen(false)}>
                  <IoMdClose className="text-2xl text-black transition-all duration-300 hover:text-[#C89B5B] hover:scale-110" />
                </button>
              </div>

              {showSearchResults && searchResults.length > 0 && (
                <div className="w-full rounded-2xl border border-black/5 bg-white/95 p-2 shadow-[0_16px_45px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                  <ul className="max-h-64 overflow-y-auto">
                    {searchResults.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={() => {
                            setShowSearchResults(false);
                            setSearchQuery("");
                            setIsSearchOpen(false);
                          }}
                          className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-300 hover:bg-black/[0.03]"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f0e8] text-sm font-semibold text-[#C89B5B]">
                            {product.title?.charAt(0) || "P"}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#1a1510]">
                              {product.title}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {product.category}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/search?q=${encodeURIComponent(searchQuery.trim())}`}
                    onClick={() => {
                      setShowSearchResults(false);
                      setSearchQuery("");
                      setIsSearchOpen(false);
                    }}
                    className="mt-2 block rounded-xl border border-black/5 px-3 py-2 text-center text-sm font-medium text-[#8B6914] transition-colors duration-300 hover:bg-[#FFF8EC]"
                  >
                    View all results
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[998]"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 left-0 h-screen w-[300px] max-w-[80vw] bg-white/90 backdrop-blur-xl border-r border-black/5 transition-all duration-500 z-[999] overflow-y-scroll ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-black/5">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="uppercase text-3xl font-semibold tracking-widest heading-font text-[#C89B5B]"
          >
            Luxora
          </Link>

          <button onClick={() => setIsOpen(false)}>
            <AiOutlineClose className="text-[24px] hover:text-[#C89B5B] transition-colors duration-300" />
          </button>
        </div>

        {/* Luxury Intro */}
        <div className="px-6 py-8 border-b border-black/5">
          <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-400">
            Luxury Products
          </p>

          <h2 className="mt-2 text-2xl font-light leading-tight">
            Discover Modern Elegance
          </h2>
        </div>

        {/* Navigation */}
        <nav className="py-2">
          <ul className="flex flex-col">
            <li>
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-5 uppercase tracking-[0.15em] text-[12px] font-medium border-b border-black/5 hover:bg-black/[0.02] transition-all duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/shop"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-5 uppercase tracking-[0.15em] text-[12px] font-medium border-b border-black/5 hover:bg-black/[0.02] transition-all duration-300"
              >
                Shop
              </Link>
            </li>

            {/* Categories Dropdown */}
            <li className="border-b border-black/5">
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="w-full flex items-center justify-between px-6 py-5 uppercase tracking-[0.15em] text-[12px] font-medium"
              >
                <span>Categories</span>

                <IoIosArrowDown
                  className={`transition-transform duration-300 ${
                    isCategoryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  isCategoryOpen ? "max-h-96" : "max-h-0"
                }`}
              >
                <ul className="bg-neutral-50">
                  {categories.map((category, index) => (
                    <Link
                      onClick={() => setIsOpen(false)}
                      key={index}
                      href={`/categories/${category.name}`}
                    >
                      <li className="px-10 py-3 capitalize text-[13px] tracking-wide border-t border-black/5 hover:bg-black/[0.02] hover:pl-12 cursor-pointer transition-all duration-300">
                        {category.name}
                      </li>
                    </Link>
                  ))}
                </ul>
              </div>
            </li>

            <li>
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-5 uppercase tracking-[0.15em] text-[12px] font-medium border-b border-black/5 hover:bg-black/[0.02] transition-all duration-300"
              >
                My Account
              </Link>
            </li>

            <li>
              <Link
                href="/cart"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-5 uppercase tracking-[0.15em] text-[12px] font-medium border-b border-black/5 hover:bg-black/[0.02] transition-all duration-300"
              >
                Cart ({total_item})
              </Link>
            </li>

            <li>
              <Link
                href="/orders"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-5 uppercase tracking-[0.15em] text-[12px] font-medium border-b border-black/5 hover:bg-black/[0.02] transition-all duration-300"
              >
                Orders
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div style={{ height: headerHeight }}></div>
    </header>
  );
};

export default Navbar;
