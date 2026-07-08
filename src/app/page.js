import Hero from "@/components/HomePage/Hero.jsx";
import CategorySec from "@/components/HomePage/CategorySec.jsx";
import FeaturedProducts from "@/components/HomePage/FeaturedProducts.jsx";

export default function Home() {
  return (
    <main className="">
      <Hero />
      <CategorySec />
      <FeaturedProducts />
    </main>
  );
}
