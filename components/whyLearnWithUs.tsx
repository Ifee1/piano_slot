import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import Image from "next/image";

interface Feature2Props {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  buttonPrimary: {
    text: string;
    href: string;
  };

  className?: string;
}

const WhyLearnWithUs = ({
  title,
  description,
  imageSrc,
  imageAlt,
  buttonPrimary,
}: Feature2Props) => {
  return (
    <section className="py-16 bg-[#26081C] flex flex-col items-center justify-center px-20 text-[#f7e2df]">
      <div className="container">
        <div className="grid items-center gap-8 md:gap-16 lg:grid-cols-2">
          <div>
            <Image
              width={400}
              height={600}
              src={imageSrc}
              alt={imageAlt}
              className="w-full rounded-md object-cover"
            />
          </div>
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-8">
            <h2 className="text-4xl font-semibold text-balance lg:text-5xl">
              {title}
            </h2>
            {description && (
              <p className="max-w-xl text-justify text-xl">{description}</p>
            )}
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              <Button
                className="hover:scale-120 bg-[#f7e2df] text-[#26081C] text-xl duration-500 hover:bg-[#D5FFF3] 
              hover:text-black p-5 py-7"
              >
                <a href={buttonPrimary.href} target="_blank"></a>
                {buttonPrimary.text}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { WhyLearnWithUs };
