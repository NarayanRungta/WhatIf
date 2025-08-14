import React from "react";
import HeroSection from "./screens/Final/sections/HeroSection/HeroSection.jsx";
import HowItWorks from "./screens/Final/sections/HowItWorksSection/HowItWorksSection.jsx";
import PopularSimulations from "./screens/Final/sections/PopularSimulationsSection/PopularSimulationsSection.jsx";
import CustomerReviews from "./screens/Final/sections/CustomerReviewSection/CustomerReviewSection.jsx";
import Footer from "./screens/Final/sections/FooterSection/FooterSection.jsx";
// import "./index.css";

export default function LifeSimulator() {
  return (
    <div className="bg-gradient-to-b from-[#1b1f3a] to-black text-white min-h-screen">
      <HeroSection />
      <HowItWorks />
      <PopularSimulations />
      <CustomerReviews />
      <Footer />
    </div>
  );
}
