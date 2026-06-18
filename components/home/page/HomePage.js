import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeatureSection";
import CategoriesSection from "../components/CategorySection";
import AppDownloadSection from "../components/AppDownloadSection";
import NewsletterSection from "../components/NewsLetterSection";
import PopularProducts from "../components/PopularProducts";

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <CategoriesSection />
      <PopularProducts />
      <AppDownloadSection />
      <NewsletterSection />
    </div>
  );
};

export default HomePage;
