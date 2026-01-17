"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import dynamic from "next/dynamic";
import { supabase } from "@/lib/supabaseClient";
const Navbar = dynamic(() => import("./Navbar"), {
  ssr: false,
});

// import { Navbar } from "./Navbar";

interface Hero7Props {
  heading?: string;
  description?: string;
  button?: {
    text: string;
  };
  reviews?: {
    count: number;
    rating?: number;
    avatars: {
      src: string;
      alt: string;
    }[];
  };
}

const HeroPage = ({
  heading = "Discover your sound;",
  description = "Learn from supportive instructors who meet you where you are. Whether  you're just starting or returning to the keys, we're here to guide every note.",
  button = {
    text: "Book a Lesson",
  },
}: //
Hero7Props) => {
  useEffect(() => {
    gsap.from(".hero-line", {
      y: 70, // start 50px below
      opacity: 0, // start invisible
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.5, // each element appears 0.3s after the previous
    });
  }, []);

  useEffect(() => {
    gsap.from(".hero-tinyText", {
      x: 70, // start 50px below
      opacity: 0, // start invisible
      duration: 1.2,
      ease: "power3.out",
      delay: 2,
    });
  }, []);

  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setCurrentUser(null);
        return;
      }
      setCurrentUser(session.user);
    };
    getUser();
  }, []);

  return (
    <section
      className="relative sm:py-16 lg:py-40 bg-cover bg-center h-screen text-white"
      id="hero"
    >
      <div className="absolute top-0 left-0 w-full z-30 h-[6vh]">
        <Navbar />
      </div>
      <Image
        src="/heroImage.jpg"
        alt="Alumni Hero"
        fill
        sizes="100vw"
        className="object-cover  object-[50%_70%]      
    sm:object-[50%_60%]   
    md:object-center "
        // className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-[#120920]/50 z-20"></div>

      <div className="mx-auto container text-center flex items-center justify-center flex-col gap-4 py-24 z-50 relative">
        <div className="flex max-w-5xl items-center justify-center flex-col gap-6">
          <h1 className="text-2xl font-semibold lg:text-6xl mt-2 hero-line md:text-4xl text-white">
            {heading} <br />
            Book a piano lesson that fits your rhythm
          </h1>
          <p className="text-balance lg:text-lg hero-line">{description}</p>
        </div>
        <div className="hero-line">
          <Button
            asChild
            size="lg"
            className="mt-10 hover:scale-120 duration-500 hover:bg-[#D5FFF3] hover:text-black"
          >
            <a
              className="align-center text-2xl"
              href={currentUser ? "/book" : "/register"}
            >
              {button.text}
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-1 "></div>
      </div>
    </section>
  );
};

export { HeroPage };
