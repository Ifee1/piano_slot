import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";

interface Testimonial4Props {
  className?: string;
}

const Testimonial = ({ className }: Testimonial4Props) => {
  return (
    <section
      className="py-16 bg-[#f7e2df] flex flex-col items-center justify-center px-20 text-[#26081C]"
      id="testimonial"
    >
      <h1 className="text-3xl md:text-5xl font-bold mb-4 pt-12">
        What learners are saying
      </h1>

      <p className="text-gray-700 text-lg  mb-12">
        Whether you're touching the keys for the first time or returning after a
        long break — you're not alone. Here’s what others have experienced.
      </p>

      <div className="container">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 items-stretch gap-x-0 gap-y-2 lg:grid-cols-3 lg:gap-4">
            <div className="relative w-full h-120">
              <Image
                src="/testimonial.jpg"
                alt="placeholder"
                sizes="(min-width: 1024px) 1024px, 100vw"
                fill
                className="object-center rounded-2xl"
              />
            </div>

            <Card className="col-span-2 flex items-center justify-center p-4 bg-[#26081C]">
              <div className="flex flex-col gap-4">
                <q className="text-xl font-medium lg:text-3xl">
                  My schedule is demanding, and I never imagined I could fit
                  piano into my routine again — but these lessons changed that.
                  Even 30 minutes a week helps me reset, focus, and think more
                  creatively. It’s become a part of my life I genuinely look
                  forward to
                </q>
                <div className="flex flex-col items-start">
                  <p>Chijioke Adebanjo</p>
                  <p className="text-muted-foreground">
                    CEO, Vantage Operations
                  </p>
                </div>
              </div>
            </Card>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card className="bg-[#26081C] text-[#f7e2df]">
              <CardContent className="px-6 pt-6 leading-7 text-foreground/70">
                <q>
                  I always wanted to play piano but felt intimidated. My
                  instructor helped me take it one step at a time — now I can
                  actually play songs I love.
                </q>
              </CardContent>
              <CardFooter>
                <div className="flex gap-4 leading-5">
                  <div className="relative w-10 h-10">
                    <Image
                      src="/avatar2.jpg"
                      alt="avatar Testimonial"
                      fill
                      sizes="40px"
                      className="object-center rounded-full"
                    />
                  </div>

                  <div className="text-sm">
                    <p className="font-medium">Sarah Agu</p>
                    <p className="text-muted-foreground">Corp Member</p>
                  </div>
                </div>
              </CardFooter>
            </Card>
            <Card className="bg-[#26081C] text-[#f7e2df]">
              <CardContent className="px-6 pt-6 leading-7 text-foreground/70">
                <q>
                  Returning to piano after 10 years felt scary, but the lessons
                  gave me confidence again. I never imagined I'd enjoy
                  practicing this much.
                </q>
              </CardContent>
              <CardFooter>
                <div className="flex gap-4 leading-5">
                  <div className="relative w-10 h-10">
                    <Image
                      src="/avatar1.jpg"
                      alt="avatar Testimonial"
                      fill
                      sizes="40px"
                      className="object-center rounded-full"
                    />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Daniel Kehinde</p>
                    <p className="text-muted-foreground">Chorister</p>
                  </div>
                </div>
              </CardFooter>
            </Card>
            <Card className="bg-[#26081C] text-[#f7e2df]">
              <CardContent className="px-6 pt-6 leading-7 text-foreground/70">
                <q>
                  As a complete beginner, I worried I'd be too slow. Instead,
                  I’ve felt supported from day one — every small progress keeps
                  me going.
                </q>
              </CardContent>
              <CardFooter>
                <div className="flex gap-4 leading-5">
                  <div className="relative w-10 h-10">
                    <Image
                      src="/avatar3.jpg"
                      alt="avatar Testimonial"
                      fill
                      sizes="40px"
                      className="object-center rounded-full"
                    />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">David Musa</p>
                    <p className="text-muted-foreground">Software Developer</p>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Testimonial };
