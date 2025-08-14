import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";

export const CalculationSection = () => {
  // Data for city options
  const cityOptions = [
    { value: "new-york", label: "New York" },
    { value: "london", label: "London" },
    { value: "tokyo", label: "Tokyo" },
    { value: "paris", label: "Paris" },
  ];

  // Data for lifestyle options
  const lifestyleOptions = [
    { value: "budget", label: "Budget" },
    { value: "moderate", label: "Moderate" },
    { value: "luxury", label: "Luxury" },
  ];

  return (
    <div className="flex flex-col items-center gap-2.5 w-full">
      <Card className="w-full max-w-[1176px] rounded-[40px] shadow-[7px_24px_54px_-9px_#00000080] backdrop-blur-[20px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(20px)_brightness(100%)] bg-[linear-gradient(148deg,rgba(152,193,217,0.4)_0%,rgba(152,193,217,0.1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[40px] before:[background:linear-gradient(119deg,rgba(255,255,255,1)_0%,rgba(211,141,255,0.2)_40%,rgba(189,84,255,0.3)_68%,rgba(91,1,147,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none border-none">
        <CardContent className="flex flex-col items-start justify-center gap-[70px] p-[98px]">
          {/* City Selection Row */}
          <div className="flex items-start gap-6 w-full">
            <div className="flex flex-col items-start justify-center gap-3 flex-1">
              <div className="self-stretch font-tagline font-[number:var(--tagline-font-weight)] text-[#98c1d9] text-[length:var(--tagline-font-size)] tracking-[var(--tagline-letter-spacing)] leading-[var(--tagline-line-height)] [font-style:var(--tagline-font-style)]">
                Current City
              </div>
              <Select>
                <SelectTrigger className="w-full border-[#ffffff66] rounded-md bg-transparent text-[#ffffffb2] text-xl tracking-[-0.40px] leading-[25px] font-normal">
                  <SelectValue placeholder="Select a city" />
                </SelectTrigger>
                <SelectContent>
                  {cityOptions.map((city) => (
                    <SelectItem key={city.value} value={city.value}>
                      {city.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col items-start justify-center gap-3 flex-1">
              <div className="self-stretch font-tagline font-[number:var(--tagline-font-weight)] text-[#98c1d9] text-[length:var(--tagline-font-size)] tracking-[var(--tagline-letter-spacing)] leading-[var(--tagline-line-height)] [font-style:var(--tagline-font-style)]">
                Desired City
              </div>
              <Select>
                <SelectTrigger className="w-full border-[#ffffff66] rounded-md bg-transparent text-[#ffffffb2] text-xl tracking-[-0.40px] leading-[25px] font-normal">
                  <SelectValue placeholder="Select a city" />
                </SelectTrigger>
                <SelectContent>
                  {cityOptions.map((city) => (
                    <SelectItem key={city.value} value={city.value}>
                      {city.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Salary and Lifestyle Row */}
          <div className="flex items-start gap-6 w-full">
            <div className="inline-flex items-center gap-6">
              <div className="w-36 font-tagline font-[number:var(--tagline-font-weight)] text-[#98c1d9] text-[length:var(--tagline-font-size)] tracking-[var(--tagline-letter-spacing)] leading-[var(--tagline-line-height)] [font-style:var(--tagline-font-style)]">
                Monthly Salary
              </div>

              <div className="flex w-[310px] items-center gap-[21px]">
                <Input
                  className="flex-1 border-[#ffffff4c] bg-transparent rounded-md px-4 py-2 text-[#ffffff99] text-xl tracking-[-0.40px] leading-[25px] font-normal"
                  placeholder="Enter your salary"
                />
              </div>
            </div>

            <div className="flex items-center gap-[21px] flex-1">
              <div className="w-[82px] font-tagline font-[number:var(--tagline-font-weight)] text-[#98c1d9] text-[length:var(--tagline-font-size)] tracking-[var(--tagline-letter-spacing)] leading-[var(--tagline-line-height)] [font-style:var(--tagline-font-style)]">
                Lifestyle
              </div>
              <Select className="flex-1">
                <SelectTrigger className="w-full border-[#ffffff66] rounded-md bg-transparent text-[#ffffffb2] text-xl tracking-[-0.40px] leading-[25px] font-normal">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  {lifestyleOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Buttons Row */}
          <div className="flex items-center gap-6 w-full">
            <Button className="flex-1 bg-[#071126] rounded-2xl px-[35px] py-4 h-auto">
              <span className="font-medium text-white text-2xl tracking-[0.72px] leading-6 whitespace-nowrap">
                Explore Cities
              </span>
            </Button>

            <Button className="flex-1 bg-[#071126] rounded-2xl px-[35px] py-4 h-auto">
              <span className="font-medium text-white text-2xl tracking-[0.72px] leading-6 whitespace-nowrap">
                Suprise Me
              </span>
            </Button>

            <Button className="flex-1 bg-[#071126] rounded-2xl px-[35px] py-4 h-auto">
              <span className="font-medium text-white text-2xl tracking-[0.72px] leading-6 whitespace-nowrap">
                Simulate
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
