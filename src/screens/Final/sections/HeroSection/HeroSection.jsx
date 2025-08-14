import React from "react";

export const HeroSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-2.5 py-60 px-0 relative">
      <div className="flex flex-col w-full max-w-[1176px] items-start gap-8 relative">
        <h1 className="relative self-stretch mt-[-1.00px] [font-family:'Cooper_Black-Regular',Helvetica] font-normal text-[56px] tracking-[0] leading-[56px]">
          <span className="text-white leading-[51.2px]">WHAT</span>
          <span className="text-[#071126] leading-[51.2px]">&nbsp;</span>
          <span className="text-white leading-[51.2px]">IF</span>
          <span className="text-white leading-[51.2px]">&nbsp;</span>
          <span className="text-white leading-[51.2px]">YOUR</span>
          <span className="text-[#071126] leading-[51.2px]">&nbsp;</span>
          <span className="text-white leading-[51.2px]">
            LIFE <br />
            CHANGED?
          </span>
        </h1>

        <p className="relative self-stretch [font-family:'Inter',Helvetica] font-bold text-white text-[22px] tracking-[-0.11px] leading-normal">
          Wondering how your life would look in a new city?
          <br />
          Curious about living with a different salary or lifestyle?
          <br />
          We pull real-world data to simulate your possible future.
          <br />
          Compare, visualize, and explore your &quot;what if&quot; life today.
        </p>
      </div>
    </section>
  );
};
