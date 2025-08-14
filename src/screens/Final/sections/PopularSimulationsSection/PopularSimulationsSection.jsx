import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const PopularSimulationsSection = () => {
  // Data for simulation cards
  const simulationCards = [
    {
      id: 1,
      title: "What if I moved to Tokyo?",
      description: "Cost of living, culture shocks, and bullet trains.",
      image:
        "https://c.animaapp.com/me73vqqxWL65Ia/img/neon-glow--tokyo-s-vibrant-nightlife---urban-japan-art-print-1.png",
    },
    {
      id: 2,
      title: "What if I worked remotely from Goa?",
      description: "Beaches, co-working spaces, and affordable rent.",
      image:
        "https://c.animaapp.com/me73vqqxWL65Ia/img/neon-glow--tokyo-s-vibrant-nightlife---urban-japan-art-print-1-1.png",
    },
    {
      id: 3,
      title: "What if I doubled my salary?",
      description: "How life scales — rent, food, travel, fun.",
      image:
        "https://c.animaapp.com/me73vqqxWL65Ia/img/neon-glow--tokyo-s-vibrant-nightlife---urban-japan-art-print-1-2.png",
    },
    {
      id: 4,
      title: "What if I switched to minimal living?",
      description: "Save money, reduce clutter, live intentionally.",
      image:
        "https://c.animaapp.com/me73vqqxWL65Ia/img/neon-glow--tokyo-s-vibrant-nightlife---urban-japan-art-print-1-4.png",
    },
    {
      id: 5,
      title: "What if I became a freelancer in Europe?",
      description: "Digital nomad life in Lisbon or Berlin.",
      image:
        "https://c.animaapp.com/me73vqqxWL65Ia/img/neon-glow--tokyo-s-vibrant-nightlife---urban-japan-art-print-1-4.png",
    },
    {
      id: 6,
      title: "What if I moved from a small town to a metro?",
      description: "Higher costs, better opportunities — is it worth it?",
      image:
        "https://c.animaapp.com/me73vqqxWL65Ia/img/neon-glow--tokyo-s-vibrant-nightlife---urban-japan-art-print-1-5.png",
    },
  ];

  return (
    <section className="flex flex-col w-full items-center py-24">
      <div className="flex flex-col w-full max-w-[1176px] items-start gap-[70px]">
        <h2 className="w-full font-h2 font-[number:var(--h2-font-weight)] text-white text-[length:var(--h2-font-size)] tracking-[var(--h2-letter-spacing)] leading-[var(--h2-line-height)] [font-style:var(--h2-font-style)]">
          Popular Simulations
        </h2>

        <div className="flex flex-wrap items-end justify-center gap-[60px_24px] w-full">
          {simulationCards.map((card) => (
            <Card
              key={card.id}
              className="flex flex-col w-[376px] rounded-2xl overflow-hidden shadow-[10px_18px_47px_#00000080] bg-transparent"
            >
              <img
                className="w-full h-[222px] rounded-t-2xl object-cover"
                alt={card.title}
                src={card.image}
              />
              <CardContent className="flex flex-col items-start justify-end gap-3.5 pt-4 pb-6 px-6 bg-[#98c1d9e6] rounded-b-2xl">
                <h4 className="h-[57px] font-h4 font-[number:var(--h4-font-weight)] text-[#071126] text-[length:var(--h4-font-size)] tracking-[var(--h4-letter-spacing)] leading-[var(--h4-line-height)] [font-style:var(--h4-font-style)]">
                  {card.title}
                </h4>
                <p className="font-paragraph-text font-[number:var(--paragraph-text-font-weight)] text-[#071126] text-[length:var(--paragraph-text-font-size)] tracking-[var(--paragraph-text-letter-spacing)] leading-[var(--paragraph-text-line-height)] [font-style:var(--paragraph-text-font-style)]">
                  {card.description}
                </p>
                <div className="inline-flex h-8 items-center justify-center gap-2.5 rounded-xl">
                  <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#07112666] text-2xl tracking-[0.72px] leading-6 underline whitespace-nowrap cursor-pointer">
                    Read More
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}

          <Button className="px-[35px] py-4 bg-[#98c1d9] rounded-2xl hover:bg-[#7ba9c1]">
            <span className="[font-family:'Inter',Helvetica] font-medium text-[#071126] text-2xl tracking-[0.72px] leading-6 whitespace-nowrap">
              Browse Simulations
            </span>
          </Button>

          <Card className="w-full max-w-[976px] px-[50px] py-8 bg-[#98c1d9b2] rounded-2xl shadow-[6px_14px_50px_#98c1d940] backdrop-blur-[20px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(20px)_brightness(100%)]">
            <CardContent className="flex flex-col gap-5 p-0">
              <span className="w-7 h-[27px] [font-family:'Merriweather',Helvetica] font-normal italic text-[#071126b2] text-[54px] text-right tracking-[-1.08px] leading-[normal] whitespace-nowrap">
                &quot;
              </span>
              <p className="[font-family:'Merriweather',Helvetica] font-normal italic text-[#071126b2] text-[28px] tracking-[-0.56px] leading-[normal]">
                Go confidently in the direction of your dreams. Live the life
                you have imagined.
              </p>
              <p className="[font-family:'Inter',Helvetica] font-extrabold text-[#07112666] text-xl text-right tracking-[0.40px] leading-5">
                ~&nbsp;&nbsp;Henry David Thoreau
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
