import React from "react";
import Hero from "./HomePage/Hero";
import CategorySec from "./HomePage/CategorySec";
import FeaturedProducts from "./HomePage/FeaturedProducts";
import BottomBanner from "./HomePage/BottomBanner";
import Review from "./HomePage/Review";

const HomeSections = () => {
  return (
    <div>
      <Hero />
      <CategorySec />
      <FeaturedProducts />
      <BottomBanner />
      <Review />
    </div>
  );
};

export default HomeSections;
