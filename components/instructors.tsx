import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { instructors } from "@/app/data/instructor";

// interface Feature {
//   id: string;
//   name: string;
//   experience: string;
//   image: string;
//   bio: string;
// }

interface Feature73Props {
  title: string;
  description?: string;
  // features?: Feature[];
  className?: string;
}

const Instructors = ({ title, description }: Feature73Props) => {
  return (
    <div className="py-56 bg-[#26081C] flex flex-col items-center justify-center px-20 text-[#f7e2df]">
      <div className="mb-8">
        <h2 className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 text-center capitalize">
          {title}
        </h2>

        <p className="mb-8 text-muted-foreground lg:text-lg">{description}</p>
        <div className="flex items-center justify-center">
          <Button className="hover:scale-120 bg-[#26081C] text-[#f7e2df] text-2xl duration-500 hover:bg-[#D5FFF3] hover:text-black p-5">
            Book a lesson
          </Button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3 lg:gap-8 text-[#f7e2df]">
        {instructors?.map((inst) => (
          <div
            key={inst.id}
            className="flex flex-col rounded-xl border border-border hover:scale-110 duration-200 ease-in"
          >
            <Image
              src={inst.image}
              alt={inst.name}
              width={800}
              height={200}
              className="object-center rounded-2xl"
            />

            <div className="px-6 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
              <h3 className="mb-1 text-lg font-semibold md:mb-4 md:text-2xl lg:mb-6">
                {inst.name}
              </h3>
              <p className="lg:text-lg mb-3">{inst.bio}</p>
              <p className="lg:text-lg text-gray-400">{inst.experience}</p>
              <a
                href="/book"
                className="inline-block px-5 py-2 bg-[#f7e2df] text-[#26081C] rounded-lg hover:bg-[#D5FFF3] transition"
              >
                Book with {inst.name.split(" ")[0]}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { Instructors };
