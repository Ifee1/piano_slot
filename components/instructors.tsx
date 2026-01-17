import { Button } from "@/components/ui/button";
import Image from "next/image";
import { instructors } from "@/app/data/instructor";

interface Feature73Props {
  title: string;
  description?: string;
  // features?: Feature[];
  className?: string;
}

const Instructors = ({ title, description }: Feature73Props) => {
  return (
    <div
      className="scroll-mt-28 py-36 bg-[#26081C] flex flex-col items-center justify-center px-20 text-[#f7e2df]"
      id="instructors"
    >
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
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 text-[#f7e2df]">
        {instructors?.map((inst) => (
          <div
            key={inst.id}
            className="flex flex-col rounded-xl border border-border hover:scale-110 duration-400 ease-in"
          >
            <div className="relative w-full h-180">
              <Image
                src={inst.image}
                alt={inst.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-center rounded-2xl"
              />
            </div>

            <div className="flex flex-col p-6 h-70">
              <h3 className="font-semibold text-xl mb-2">{inst.name}</h3>

              <p className="leading-relaxed mb-3">{inst.bio}</p>

              {/* bottom section */}
              <div className="flex flex-col items-start justify-start  gap-4 mt-auto pt-4 border-t border-gray-800">
                <p className="text-md text-gray-500">{inst.experience}</p>

                <a
                  href="/book"
                  className="inline-block px-5 py-2 bg-[#f7e2df] text-[#26081C] rounded-lg hover:bg-[#fdd] transition"
                >
                  Book with {inst.name.split(" ")[0]}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { Instructors };
