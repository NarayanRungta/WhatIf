import React from "react";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";

export const FooterSection = () => {
  // Social media icons data
  const socialIcons = [
    {
      alt: "Youtube logo",
      src: "https://c.animaapp.com/me73vqqxWL65Ia/img/youtube-logo-featured-1.png",
      width: "w-8",
      height: "h-[23px]",
    },
    {
      alt: "Images",
      src: "https://c.animaapp.com/me73vqqxWL65Ia/img/images-1.png",
      width: "w-[33px]",
      height: "h-[27px]",
      position: "-top-0.5",
    },
    {
      alt: "Img",
      src: "https://c.animaapp.com/me73vqqxWL65Ia/img/ff5ae72f423c7a1a2e6daf347ff1b5e2-1.png",
      width: "w-8",
      height: "h-8",
      position: "top-[-5px]",
    },
  ];

  // Footer links data
  const footerSections = [
    {
      title: "Explore",
      links: [
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector-8.svg",
          text: "popular simulations",
        },
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector-1.svg",
          text: "city explorer",
        },
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector-4.svg",
          text: "lifestyle planner",
        },
      ],
    },
    {
      title: "Company",
      links: [
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector-2.svg",
          text: "about us",
        },
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/group.png",
          text: "how it works",
        },
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector.svg",
          text: "community",
        },
      ],
    },
    {
      title: "Account",
      links: [
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector-3.svg",
          text: "login/register",
        },
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector-6.svg",
          text: "dashboard",
        },
        {
          icon: "https://c.animaapp.com/me73vqqxWL65Ia/img/vector.svg",
          text: "notifications",
        },
      ],
    },
  ];

  return (
    <div className="w-full py-16">
      <footer className="max-w-[1176px] mx-auto flex flex-col gap-[60px]">
        <div className="flex flex-col gap-[53px] w-full">
          {/* Header with logo, contact, and social icons */}
          <div className="flex items-center justify-between w-full">
            <img
              className="w-12 h-[47px] object-cover"
              alt="Logo"
              src="https://c.animaapp.com/me73vqqxWL65Ia/img/image-3.png"
            />

            <div className="flex items-end rounded-xl">
              <div className="font-paragraph-text text-[#98c1d9] text-xl leading-5 underline">
                Contact Us
              </div>
            </div>

            <div className="flex items-center gap-8 py-1.5">
              {socialIcons.map((icon, index) => (
                <div
                  key={`social-icon-${index}`}
                  className="relative w-[31.94px] h-[23px]"
                >
                  {index === 0 && (
                    <div className="w-4 h-4 top-[5px] left-2 absolute bg-white" />
                  )}
                  {index === 2 && (
                    <div className="w-[25px] h-[25px] top-1 left-[3px] absolute bg-white" />
                  )}
                  <img
                    className={`absolute ${icon.width} ${icon.height} ${icon.position || "top-0"} left-0`}
                    alt={icon.alt}
                    src={icon.src}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Main footer content with columns */}
          <div className="flex gap-6 w-full">
            {/* Newsletter subscription column */}
            <div className="flex flex-col gap-6 flex-1">
              <div className="font-paragraph-bold-text text-[#98c1d9] text-[length:var(--paragraph-bold-text-font-size)] tracking-[var(--paragraph-bold-text-letter-spacing)] leading-[var(--paragraph-bold-text-line-height)]">
                Stay in loop :
              </div>

              <div className="flex w-[276px] items-center gap-[21px]">
                <Input
                  className="flex-1 border-[#98c1d966] text-[#98c1d9a6] text-xl tracking-[-0.40px] leading-[25px] rounded-md"
                  placeholder="Email Address.."
                />
              </div>

              <div className="flex w-full rounded-xl">
                <div className="flex-1 font-normal text-[#98c1d9e6] text-2xl tracking-[0.72px] leading-6 underline">
                  Submit
                </div>
              </div>
            </div>

            {/* Dynamic footer sections */}
            {footerSections.map((section, sectionIndex) => (
              <div
                key={`footer-section-${sectionIndex}`}
                className="flex flex-col gap-6 flex-1"
              >
                <div className="font-paragraph-bold-text text-[#98c1d9] text-[length:var(--paragraph-bold-text-font-size)] tracking-[var(--paragraph-bold-text-letter-spacing)] leading-[var(--paragraph-bold-text-line-height)]">
                  {section.title}
                </div>

                {section.links.map((link, linkIndex) => (
                  <div
                    key={`link-${sectionIndex}-${linkIndex}`}
                    className="flex items-start gap-2 w-full"
                  >
                    <img
                      className="w-[22px] h-[22px]"
                      alt={`${link.text} icon`}
                      src={link.icon}
                    />

                    <div className="flex h-[25.71px] items-start gap-2.5 flex-1 rounded-xl">
                      <div className="flex-1 mt-[-1.00px] font-paragraph-text text-[#98c1d9e6] text-xl leading-5 underline">
                        {link.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Separator
          className="w-full h-px bg-transparent"
          style={{
            backgroundImage:
              "url(https://c.animaapp.com/me73vqqxWL65Ia/img/vector-3677.svg)",
            backgroundSize: "100% 1px",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Footer bottom with copyright and links */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-start gap-1.5 flex-1">
            <img
              className="w-[15px] h-[15px]"
              alt="Copyright icon"
              src="https://c.animaapp.com/me73vqqxWL65Ia/img/vector-5.svg"
            />

            <div className="flex-1 font-semibold text-[#98c1d9] text-base tracking-[0.48px] leading-4">
              2025 What If Simulator. All rights reserved.
            </div>
          </div>

          <div className="flex-1 font-normal text-[#98c1d9] text-base text-right tracking-[0.48px] leading-4">
            Privacy Policy&nbsp;&nbsp;|&nbsp;&nbsp;Terms &amp; Conditions
          </div>
        </div>
      </footer>
    </div>
  );
};
