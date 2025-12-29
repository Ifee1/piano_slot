import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import Image from "next/image";

interface Feature {
  id: string;
  heading: string;
  description: string;
  image: string;
}

interface Feature73Props {
  title: string;
  description?: string;

  features?: Feature[];
  className?: string;
}

const Features = ({
  description = "From choosing your instructor to reserving your lesson, booking is designed to feel natural — so you can focus on playing, not paperwork.",

  features = [
    {
      id: "feature-1",
      heading: "Choose your Instructor",
      description:
        " Browse experienced piano teachers and find someone who understands your goals and helps you grow with confidence.",
      image: "/instructor1.png",
      // url: "https://shadcnblocks.com",
    },
    {
      id: "feature-2",
      heading: "Pick a time that fits your rhythm",
      description:
        "Explore available lesson slots and reserve the one that works best for your schedule.",
      image: "/pickTimenmn.png",
    },
    {
      id: "feature-3",
      heading: "Start Learning with Confidence",
      description:
        "Show up ready to play — your instructor will guide each step, whether you're beginning or returning to the keys.",
      image: "/start.png",
    },
  ],
  className,
}: Feature73Props) => {
  return (
    <div className="py-56 bg-[#f7e2df] flex flex-col items-center justify-center px-20 text-[#26081C]">
      <div className="mb-8">
        <h2 className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 text-center  capitalize">
          Start your piano journey in three simple steps
        </h2>

        <p className="mb-8 text-muted-foreground lg:text-lg">{description}</p>
        <div className="flex items-center justify-center">
          <Button className="hover:scale-120 bg-[#26081C] text-[#f7e2df] text-2xl duration-500 hover:bg-[#D5FFF3] hover:text-black p-5">
            Book a lesson
          </Button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="flex flex-col  rounded-xl border border-border"
          >
            <Image
              src={feature.image}
              alt={feature.heading}
              width={800}
              height={150}
              className="object-center transition-opacity duration-100 ease-in hover:opacity-80"
            />

            <div className="px-6 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12 text-[#150811]">
              <h3 className="mb-3 text-lg font-semibold md:mb-4 md:text-2xl lg:mb-6">
                {feature.heading}
              </h3>
              <p className="lg:text-lg text-gray-700">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { Features };
