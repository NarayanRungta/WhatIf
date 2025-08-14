import React from "react";
import { Button } from "../../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../../components/ui/navigation-menu";
import { CalculationSection } from "../sections/CalculationSection";
import { CustomerReviewsSection } from "./sections/CustomerReviewsSection/CustomerReviewsSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { PopularSimulationsSection } from "./sections/PopularSimulationsSection";

export const Final = () => {
  // Navigation menu items data
  const leftNavItems = [
    { label: "Simulator", href: "#simulator" },
    { label: "Planner", href: "#planner" },
    { label: "Explorer", href: "#explorer" },
  ];

  const rightNavItems = [
    { label: "Community", href: "#community" },
    { label: "About Us", href: "#about" },
  ];

  return (
    <div
      className="bg-[#000714] flex flex-col items-center w-full"
      data-model-id="324:891"
    >
      <div className="bg-[#000714] overflow-hidden w-full max-w-[1440px] relative">
        {/* Background image */}
        <img
          className="w-full h-[906px] object-cover"
          alt="Background element"
          src="https://c.animaapp.com/me73vqqxWL65Ia/img/4c41522b-7289-4b30-9613-43247738da3f-1.png"
        />

        {/* Fixed header/navigation */}
        <header className="flex flex-col w-full max-w-[976px] h-16 items-start fixed top-[81px] left-1/2 transform -translate-x-1/2 bg-transparent backdrop-blur-[10px] backdrop-brightness-[100%] z-50">
          <div className="flex items-center justify-between px-[30px] py-2.5 relative flex-1 self-stretch w-full bg-[#98c1d966] rounded-[60px]">
            <NavigationMenu className="max-w-none">
              <NavigationMenuList className="flex items-center gap-[45px] px-[5px]">
                {leftNavItems.map((item, index) => (
                  <NavigationMenuItem key={index}>
                    <a
                      href={item.href}
                      className="font-extrabold text-white text-lg"
                    >
                      {item.label}
                    </a>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            <img
              className="absolute w-[63px] h-[62px] top-px left-1/2 transform -translate-x-1/2 object-cover"
              alt="Logo"
              src="https://c.animaapp.com/me73vqqxWL65Ia/img/image-2.png"
            />

            <NavigationMenu className="max-w-none">
              <NavigationMenuList className="flex items-center gap-[45px] px-[5px]">
                {rightNavItems.map((item, index) => (
                  <NavigationMenuItem key={index}>
                    <a
                      href={item.href}
                      className="font-extrabold text-white text-lg"
                    >
                      {item.label}
                    </a>
                  </NavigationMenuItem>
                ))}
                <NavigationMenuItem>
                  <Button className="w-11 h-11 p-0 bg-[#071126] rounded-[30px] flex items-center justify-center">
                    <img
                      className="w-[22.56px] h-[23.9px]"
                      alt="Search icon"
                      src="https://c.animaapp.com/me73vqqxWL65Ia/img/union.svg"
                    />
                  </Button>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </header>

        {/* Main content sections */}
        <div className="relative">
          {/* Hero and Calculation sections */}
          <HeroSection />
          <CalculationSection />

          {/* How It Works section */}
          <HowItWorksSection />

          {/* Popular Simulations section */}
          <PopularSimulationsSection />

          {/* Customer Reviews section */}
          <CustomerReviewsSection />

          {/* Background image for lower sections */}
          <img
            className="w-full h-[2138px] object-cover"
            alt="Background element"
            src="https://c.animaapp.com/me73vqqxWL65Ia/img/183c66e3-28b5-4ed4-9b0b-6e61f59c28b0-1.png"
          />

          {/* Footer section */}
          <FooterSection />
        </div>
      </div>
    </div>
  );
};
