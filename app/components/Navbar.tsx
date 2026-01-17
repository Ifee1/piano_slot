"use client";

import { Menu, MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

interface Navbar5Props {
  className?: string;
}

const Navbar = ({ className }: Navbar5Props) => {
  const [navBg, setNavBg] = useState(false);
  useEffect(function () {
    const handler = () => {
      if (window.scrollY > 90) setNavBg(true);
      if (window.scrollY < 90) setNavBg(false);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const [useLightText, setUseLightText] = useState(true);

  const isDarkColor = (rgb: string) => {
    const [r, g, b] = rgb.match(/\d+/g)!.map(Number);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness < 140;
  };

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;

      // 🔒 BEFORE first 100vh → FORCE light text
      if (window.scrollY < vh) {
        setUseLightText(true);
        return;
      }

      // 🔓 AFTER first 100vh → detect background
      let el = document.elementFromPoint(window.innerWidth / 2, 90);

      while (el) {
        const bg = getComputedStyle(el).backgroundColor;

        if (bg && bg !== "rgba(0, 0, 0, 0)") {
          setUseLightText(isDarkColor(bg));
          break;
        }

        el = el.parentElement;
      }
    };

    window.addEventListener("scroll", onScroll);
    onScroll(); // initial run

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menu = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "How it Works",
      href: "#how-It-Works",
    },
    {
      title: "Why US",
      href: "#why-us",
    },
    {
      title: "Testimonial",
      href: "#testimonial",
    },
    {
      title: "Instructors",
      href: "#instructors",
    },
    {
      title: "Admin",
      href: "/admin",
    },
  ];

  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  console.log(currentUser);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setCurrentUser(null);
        setAuthLoading(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("first_name")
        .eq("id", session.user.id)
        .single();

      setCurrentUser(data?.first_name ?? null);
      setAuthLoading(false);
    };
    getUser();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <section className="relative">
      <div
        className={`cursor-pointer fixed top-10 left-0 w-full h-[6vh] z-9999 transition-colors duration-200
    ${navBg ? "bg-[#efbec673] shadow-md" : "bg-transparent"}
    ${useLightText ? "text-[#f7e2df]" : "text-[#26081C]"}
  `}
      >
        <div className="max-w-full mx-auto px-10">
          {/* Desktop Menu */}
          <nav className="hidden items-center justify-between over lg:flex">
            <a href="/" className="flex items-center gap-2">
              {/* Logo */}
              <div className="relative w-10 h-10 ">
                <Image
                  src="/pianoLogo.png"
                  sizes="40px"
                  fill
                  className="object-center rounded-4xl"
                  alt="Piano Image"
                />
              </div>
              <span className="text-lg font-semibold tracking-tighter ">
                Piano Slot
              </span>
            </a>
            <div className="flex items-center text-5xl leading-0">
              <NavigationMenu className="">
                <NavigationMenuList>
                  {menu.map((item) => renderMenuItem(item))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>
            {/* <div className="flex gap-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="hover:bg-[#41CC00] bg-transparent "
              >
                <Link href="/login">Log in</Link>
              </Button>

              <Button asChild size="sm">
                <Link href="/register">Register</Link>
              </Button>
            </div> */}
            <div className="flex gap-2">
              {authLoading ? null : !currentUser ? (
                <>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="hover:bg-[#41CC00] bg-transparent "
                  >
                    <Link href="/login">Log In</Link>
                  </Button>

                  <Button asChild size="sm">
                    <Link href="/register">Register</Link>
                  </Button>
                </>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <p className="text-sm font-semibold">
                    Welcome, {currentUser}
                  </p>
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              )}
            </div>
          </nav>
          <div className="block lg:hidden">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <a href="/" className="flex items-center gap-2">
                <Image
                  src="/pianoLogo.png"
                  width={50}
                  height={100}
                  className="rounded-4xl"
                  alt="Piano Image"
                />
              </a>
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="pointer-events-auto"
                  >
                    <Menu className="size-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent className="overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>
                      <a href="/" className="flex items-center gap-2">
                        <Image
                          src="/pianoLogo.png"
                          width={50}
                          height={100}
                          className="rounded-4xl"
                          alt="Piano Image"
                        />
                      </a>
                    </SheetTitle>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const renderMenuItem = (item: any) => {
  if (item.menu) {
    return (
      <NavigationMenuItem key={item.title} className="">
        <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
        <NavigationMenuContent className=""></NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem
      key={item.title}
      className="hover:outline-2 hover:outline-[#f7e2df] rounded-3xl"
    >
      <NavigationMenuLink
        href={item.href}
        className="bg-transparent  group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium"
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

export default Navbar;
