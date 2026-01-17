"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Cta10Props {
  heading: string;
  description: string;
  button?: {
    text: string;
    url: string;
  };
  className?: string;
}

const Footer = ({ heading, description, button }: Cta10Props) => {
  return (
    <footer className="py-36 bg-[#f7e2df] flex flex-col items-center justify-center px-20 text-[#26081C]">
      <div className="container">
        <div className="flex w-full flex-col gap-16 overflow-hidden rounded-lg bg-[#26081c] p-8 md:rounded-xl lg:flex-row lg:items-center lg:p-12 text-[#f7e2df] ">
          <div className="flex-1">
            <h3 className="mb-3 text-2xl font-semibold md:mb-4 md:text-4xl lg:mb-6">
              {heading}
            </h3>
            <p className="max-w-xl text-muted-foreground lg:text-lg">
              {description}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            {button && (
              <Button
                asChild
                variant="default"
                size="lg"
                className="duration-500 hover:bg-[#D5FFF3] hover:scale-105"
              >
                <a href={button.url}>{button.text}</a>
              </Button>
            )}
          </div>
          <hr className="border-gray-700 my-14" />

          {/* --- FOOTER LINKS --- */}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-16 px-2 text-sm hover:text-[#FF3366] transition">
          {/* Left */}
          <p className="">
            © {new Date().getFullYear()} PianoFlow. All rights reserved.
          </p>

          {/* Right */}
          <div className="flex gap-6 ">
            <button
              onClick={() => {
                document.getElementById("hero")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-[#26081C] hover:text-[#FF3366] transition cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => {
                document.getElementById("how-It-Works")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-[#26081C] hover:text-[#FF3366] transition cursor-pointer"
            >
              How it Works
            </button>
            <button
              onClick={() => {
                document.getElementById("why-us")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-[#26081C] hover:text-[#FF3366] transition cursor-pointer"
            >
              Why Us
            </button>
            <button
              onClick={() => {
                document.getElementById("testimonial")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-[#26081C] hover:text-[#FF3366] transition cursor-pointer"
            >
              Testimonial
            </button>
            <button
              onClick={() => {
                document.getElementById("instructors")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-[#26081C] hover:text-[#FF3366] transition cursor-pointer"
            >
              Instructors
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
