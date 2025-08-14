import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const HowItWorksSection = () => {
  const steps = [
    {
      icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/frame-94.svg",
      title: "Choose Your Life Settings",
    },
    {
      icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/frame-95.svg",
      title: "We Pull Real-World Data",
    },
    {
      icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/frame-96.svg",
      title: "Generate Your Simulation",
    },
    {
      icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/how-works-icon4.png",
      isImage: true,
      title: "Visualize Your New Lifestyle",
    },
  ];

  return (
    <section className="flex flex-col w-full items-center justify-center py-24">
      <div className="flex flex-col items-start gap-[70px]">
        <h2 className="font-h2 font-[number:var(--h2-font-weight)] text-white text-[length:var(--h2-font-size)] tracking-[var(--h2-letter-spacing)] leading-[var(--h2-line-height)] [font-style:var(--h2-font-style)]">
          How It Works
        </h2>

        <div className="flex flex-col items-center justify-end gap-[60px]">
          <div className="flex flex-wrap items-center justify-center gap-[43px]">
            {steps.map((step, index) => (
              <Card key={index} className="bg-transparent border-0">
                <CardContent className="flex flex-col items-center gap-6 p-0">
                  {step.isImage ? (
                    <img
                      className="w-44 h-44"
                      alt={`Step ${index + 1}`}
                      src={step.icon}
                    />
                  ) : (
                    <img
                      className="flex-[0_0_auto]"
                      alt={`Step ${index + 1}`}
                      src={step.icon}
                    />
                  )}
                  <p className="w-44 font-paragraph-bold-text font-[number:var(--paragraph-bold-text-font-weight)] text-white text-[length:var(--paragraph-bold-text-font-size)] text-center tracking-[var(--paragraph-bold-text-letter-spacing)] leading-[var(--paragraph-bold-text-line-height)] [font-style:var(--paragraph-bold-text-font-style)]">
                    {step.title}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button className="px-[35px] py-4 bg-[#98c1d9] rounded-2xl hover:bg-[#7ba9c1]">
            <span className="[font-family:'Inter',Helvetica] font-medium text-[#071126] text-2xl tracking-[0.72px] leading-6 whitespace-nowrap">
              See How It Works
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};
