import "./globals.css";
import { playfair, inter } from "./fonts";
import Navbar from "@/components/Navbar.jsx";
import Footer from "@/components/Footer.jsx";
import { AppProvider } from "@/context/ProductContext.jsx";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext.jsx";

export const metadata = {
  title: "Luxora Store",
  description:
    "Luxora Store is a premium online store that offers a curated selection of high-quality products, ranging from fashion and accessories to home decor and lifestyle essentials. Our mission is to provide our customers with an exceptional shopping experience, combining luxury, style, and convenience. Explore our exclusive collections and discover the perfect items to elevate your lifestyle.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${playfair.variable} ${inter.variable}`}
    >
      <body
        className={`min-h-full flex flex-col bg-[#F8F5F0] ${inter.className}`}
      >
        <AppProvider>
          <ToastProvider>
            <CartProvider>
              <Navbar />
              {children}
              <Footer />
            </CartProvider>
          </ToastProvider>
        </AppProvider>
      </body>
    </html>
  );
}
