import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../components/ui/carousel";

export const CustomerReviewsSection = () => {
  // Customer reviews data
  const reviews = [
    {
      id: 1,
      text: '"This tool helped me confidently decide between staying in Delhi or exploring opportunities in Dubai. Loved the clarity!"',
      rating: 4.5,
      name: "Ananya Verma",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-9.svg",
    },
    {
      id: 2,
      text: '"Incredible visualization. Great experience I had! But I just wish it had even more cities in India to compare."',
      rating: 4,
      name: "Rohan Mehta",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-5.svg",
    },
    {
      id: 3,
      text: '"The lifestyle simulation felt so personal. It helped me figure out if moving to Berlin was financially smart."',
      rating: 5,
      name: "Sophie Anders",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-8.svg",
    },
    {
      id: 4,
      text: '"Good tool overall, but it would be nice to have more visual customization and layout flexibility. But it is a useful tool. "',
      rating: 3.5,
      name: "Alina Petrova",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-4.svg",
    },
    {
      id: 5,
      text: '"From Milan to Lisbon? This simulator made the decision easy with data-backed lifestyle insights and clear comparisons."',
      rating: 4,
      name: "Lucas Moretti",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-6.svg",
    },
    {
      id: 6,
      text: '"Very polished design and real data. Helped me budget better and plan my transition to remote work from Goa."',
      rating: 4.5,
      name: "Ethane Roy",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo.svg",
    },
    {
      id: 7,
      text: '"I liked the UI, but some salary ranges seemed unrealistic. Could use improvement there, especially for smaller cities."',
      rating: 3.5,
      name: "Nisha Kapoor",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-1.svg",
    },
    {
      id: 8,
      text: '"Loved the clean visuals and step-by-step guide. My move from Chennai to Pune made total sense after this."',
      rating: 4.5,
      name: "Sana Rahim",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-7.svg",
    },
    {
      id: 9,
      text: '"As someone who travels a lot, this helped me project living costs in new cities before fully committing. Brilliant!"',
      rating: 4,
      name: "Daniel Liu",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-3.svg",
    },
    {
      id: 10,
      text: '"Finally a tool that shows not just cost of living, but actual lifestyle impact. Helped me make smarter life choices. 10/10. "',
      rating: 5,
      name: "Carlos Navarro",
      photo: "https://c.animaapp.com/me73vqqxWL65Ia/img/customer-photo-2.svg",
    },
  ];

  // Quotes data
  const quotes = [
    {
      id: 1,
      text: "In the middle of every difficulty lies opportunity.",
      author: "Albert Einstein",
      align: "left",
    },
    {
      id: 2,
      text: "The best way to predict the future is to create it.",
      author: "Peter Druker",
      align: "right",
    },
  ];

  // Helper function to render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <img
          key={`star-${i}`}
          className="w-[35px] h-[35px]"
          alt="Star"
          src="https://c.animaapp.com/me73vqqxWL65Ia/img/star-3.svg"
        />,
      );
    }

    // Add half star if needed
    if (hasHalfStar) {
      stars.push(
        <img
          key="half-star"
          className="w-[35px] h-[35px]"
          alt="Half star"
          src="https://c.animaapp.com/me73vqqxWL65Ia/img/group-2.png"
        />,
      );
    }

    return stars;
  };

  return (
    <section className="flex flex-col w-full items-center gap-2.5 py-16">
      <div className="flex flex-col w-full max-w-[1176px] items-start gap-[70px]">
        <h2 className="w-full font-h2 font-[number:var(--h2-font-weight)] text-white text-[length:var(--h2-font-size)] tracking-[var(--h2-letter-spacing)] leading-[var(--h2-line-height)] [font-style:var(--h2-font-style)]">
          Customer Reviews
        </h2>

        <div className="w-full h-96 relative overflow-hidden">
          <Carousel className="w-full">
            <CarouselContent className="h-96">
              {reviews.map((review) => (
                <CarouselItem
                  key={review.id}
                  className="basis-auto md:basis-1/2 lg:basis-1/3 pl-[66px]"
                >
                  <Card className="rounded-2xl shadow-[2px_16px_30px_#00000040] backdrop-blur-[20px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(20px)_brightness(100%)] bg-[linear-gradient(144deg,rgba(152,193,217,0.4)_0%,rgba(152,193,217,0.1)_100%)]">
                    <CardContent className="flex flex-col w-full items-start gap-2.5 pl-[145px] pr-10 py-[60px] relative">
                      <div className="flex flex-col items-end justify-end gap-[34px] relative self-stretch w-full">
                        <div className="flex flex-col h-[164px] items-start justify-between relative self-stretch w-full">
                          <p className="self-stretch mt-[-1.00px] font-paragraph-text font-[number:var(--paragraph-text-font-weight)] text-[#ffffff80] text-[length:var(--paragraph-text-font-size)] tracking-[var(--paragraph-text-letter-spacing)] leading-[var(--paragraph-text-line-height)] [font-style:var(--paragraph-text-font-style)]">
                            {review.text}
                          </p>

                          <div className="flex items-center gap-2 relative">
                            {renderStars(review.rating)}
                          </div>
                        </div>

                        <div className="self-stretch [font-family:'Inter',Helvetica] font-extrabold text-[#ffffff99] text-lg text-right tracking-[0.54px] leading-[18px]">
                          ~ {review.name}
                        </div>
                      </div>

                      <img
                        className="absolute w-[170px] h-[170px] top-[60px] left-[-42px]"
                        alt="Customer photo"
                        src={review.photo}
                      />
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-transparent border-none text-white hover:bg-[#ffffff20]" />
            <CarouselNext className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-transparent border-none text-white hover:bg-[#ffffff20]" />
          </Carousel>
        </div>

        {quotes.map((quote) => (
          <div
            key={quote.id}
            className={`flex flex-col w-full ${quote.align === "right" ? "items-end" : "items-start"}`}
          >
            <Card className="w-[754px] flex-[0_0_auto] bg-[#98c1d9b2] rounded-2xl overflow-hidden shadow-[6px_14px_50px_#98c1d940] backdrop-blur-[20px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(20px)_brightness(100%)]">
              <CardContent
                className={`flex flex-col gap-5 px-[50px] py-8 ${quote.align === "right" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`${quote.align === "right" ? "w-[26px] rotate-180" : "w-7"} relative h-[27px] mt-[-2.00px] [font-family:'Merriweather',Helvetica] font-normal italic text-[#071126b2] text-[54px] text-right tracking-[-1.08px] leading-[normal] whitespace-nowrap`}
                >
                  &quot;
                </div>

                <div
                  className={`self-stretch [font-family:'Merriweather',Helvetica] font-normal italic text-[#071126b2] text-[28px] ${quote.align === "right" ? "text-right" : ""} tracking-[-0.56px] leading-[normal]`}
                >
                  {quote.text}
                </div>

                <div
                  className={`self-stretch [font-family:'Inter',Helvetica] font-extrabold text-[#07112666] text-xl ${quote.align === "right" ? "" : "text-right"} tracking-[0.40px] leading-5`}
                >
                  ~ {quote.author}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};
