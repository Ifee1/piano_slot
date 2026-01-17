"use client";
import {
  AvailabilityRule,
  AvailabilityWindow,
  generateTimeSlots,
  getAvailabilityForDate,
} from "../data/availability";
import { instructors } from "../data/instructor";
import { lessonTypes } from "../data/lessonType";
import { useBookingStore } from "../store/bookingStore";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { Calendar22 } from "@/components/calendar";

function Bookings() {
  const {
    selectInstructor,
    selectedInstructor,
    selectLesson,
    selectedLesson,
    selectTimeSlot,
    booking,
    resetBooking,
    addBooking,
    selectedTimeSlot,
    selectedDate,
    setSelectedDate,
  } = useBookingStore();

  const router = useRouter();

  const isSlotBooked = (slot: AvailabilityWindow) => {
    return booking.some(
      (b) =>
        b.instructor.id === selectedInstructor?.id &&
        b.timeSlot.date === slot.date &&
        b.timeSlot.start === slot.start &&
        b.timeSlot.end === slot.end
    );
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (!selectedInstructor) return;

      const tl = gsap.timeline({
        onComplete: () => {
          // reset store AFTER animation
          selectTimeSlot(null);
          selectLesson(null);
          selectInstructor(null);
        },
      });

      // 1️⃣ Booking RIGHT slides out
      tl.to(".booking-right", {
        x: 160,
        opacity: 0,
        duration: 0.5,
        ease: "power3.in",
      })

        // 2️⃣ Booking LEFT zooms out
        .to(".booking-left", {
          scale: 0.7,
          opacity: 0,
          duration: 0.4,
          ease: "power3.in",
        })

        // 3️⃣ Hide booking screen
        .set(".booking-screen", { display: "none" })

        // 4️⃣ Bring instructor screen back
        .set(".instructor-screen", {
          display: "block",
          y: "-100%",
        })
        .to(".instructor-screen", {
          y: "0%",
          duration: 0.8,
          ease: "power3.out",
        });
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedInstructor, selectInstructor, selectLesson, selectTimeSlot]);

  useEffect(() => {
    const cards = document.querySelectorAll(".instructor-cards > div");

    const tl = gsap.timeline();

    // ===== 1️⃣ BOOKING TITLE ANIMATION =====
    tl.fromTo(
      ".booking-title",
      { opacity: 0, scale: 0.6, y: 250 },
      {
        opacity: 1,
        scale: 1,
        y: 250,
        duration: 1,
        ease: "power3.out",
      }
    )
      .to(".booking-title", { duration: 2 }) // pause
      .to(".booking-title", {
        y: 0,
        duration: 1,
        ease: "power3.inOut",
      });

    // ===== 2️⃣ INSTRUCTOR CARDS (AFTER TITLE) =====
    if (cards.length >= 3) {
      tl.set(cards, {
        opacity: 0,
        scale: 0.85,
        y: 40,
      })

        .fromTo(
          cards[0],
          { x: 80, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
        )

        .fromTo(
          cards[1],
          { x: -80, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
        )

        .fromTo(
          cards[2],
          { x: 80, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
        )

        .to(cards, {
          scale: 1,
          duration: 0.35,
          ease: "power2.out",
        });
    }
  }, []);

  useEffect(() => {
    if (!selectedInstructor) return;

    const tl = gsap.timeline();

    // 1️⃣ Instructor screen exits
    tl.to(".instructor-screen", {
      y: "-100%",
      duration: 0.9,
      ease: "power3.inOut",
    })
      .set(".instructor-screen", { display: "none" })

      // 2️⃣ Show booking screen
      .set(".booking-screen", { display: "block" })

      // 3️⃣ Prep columns
      .set(".booking-left", {
        opacity: 0,
        scale: 0.7,
      })
      .set(".booking-right", {
        opacity: 0,
        x: 160,
      })

      // 4️⃣ LEFT column zooms in FIRST
      .to(".booking-left", {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: "power3.out",
      })

      // 5️⃣ RIGHT column slides in AFTER
      .to(".booking-right", {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: "power3.out",
      });
  }, [selectedInstructor]);

  useEffect(() => {
    if (!selectedLesson) return;

    const tl = gsap.timeline();

    // 1️⃣ Lesson step slides UP and exits
    tl.to(".booking-step-lesson", {
      y: "-100%",
      opacity: 0,
      duration: 0.6,
      ease: "power3.inOut",
    })

      // 2️⃣ Hide lesson step
      .set(".booking-step-lesson", { display: "none", y: 0 })

      // 3️⃣ Prepare time step (off-screen right)
      .set(".booking-step-date", {
        display: "block",
        x: 160,
        opacity: 0,
      })

      // 4️⃣ Time step slides IN from right
      .to(".booking-step-date", {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      });
  }, [selectedLesson]);

  useEffect(() => {
    if (!selectedTimeSlot) return;

    const tl = gsap.timeline();

    // Date slides UP and exits
    tl.to(".booking-step-date", {
      y: "-100%",
      opacity: 0,
      duration: 0.6,
      ease: "power3.inOut",
    })

      // Hide date step
      .set(".booking-step-date", {
        display: "none",
        y: 0,
      })

      // Prepare summary step (off-screen right)
      .set(".booking-step-summary", {
        display: "block",
        x: 160,
        opacity: 0,
      })

      // Summary slides IN from right
      .to(".booking-step-summary", {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      });
  }, [selectedTimeSlot]);

  let slots: AvailabilityWindow[] = [];
  let rule = null;

  if (selectedDate) {
    const rule = getAvailabilityForDate(selectedDate);

    if (rule) {
      slots = generateTimeSlots(
        selectedDate.toISOString().split("T")[0],
        rule.start,
        rule.end
      );
    }
  }

  const getWeekday = (date: Date) =>
    date.toLocaleDateString("en-US", { weekday: "long" });

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#ffd6d8e8] text-[#26081C]">
      <div className="w-full h-full py-12 instructor-screen">
        <h1 className="text-2xl font-bold text-center opacity-0 booking-title">
          Book a Piano Lesson
        </h1>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 instructor-cards px-10 ">
          {instructors?.map((inst) => {
            const isSelected = selectedInstructor?.id === inst.id;
            return (
              <div
                key={inst.id}
                className={`border rounded-lg shadow-xl ring-2 ring-purple-600/40  opacity-0  p-5 ${
                  isSelected ? "border-black" : ""
                }`}
              >
                <div className="relative w-full h-120">
                  <Image
                    src={inst.image}
                    alt={inst.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 80vw"
                    className="object-center rounded-2xl"
                  />
                </div>

                <h2 className="font-semibold text-lg mt-5">{inst.name}</h2>
                <p className="text-md text-gray-800">{inst.experience}</p>
                <p className="mt-2 text-sm">{inst.bio}</p>
                <button
                  onClick={() => selectInstructor(inst)}
                  className={`mt-4 px-4 py-2 rounded cursor-pointer ${
                    isSelected
                      ? "bg-gray-300 text-black"
                      : "bg-black text-white"
                  }`}
                >
                  {isSelected ? "Selected" : "Select Instructor"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full absolute h-full py-12 booking-screen bg-[#26081C]">
        {selectedInstructor && (
          <div className="grid grid-cols-1 md:grid-cols-2 h-full items-center">
            {/* 🟦 LEFT COLUMN — STATIC */}
            <div className="flex flex-col pt-12 items-center booking-left">
              <Image
                src={selectedInstructor.image}
                alt={selectedInstructor.name}
                width={400}
                height={500}
                className="rounded-xl h-150 w-150"
              />
              <h2 className="text-xl font-semibold mt-4">
                {selectedInstructor.name}
              </h2>
              <p>{selectedInstructor.experience}</p>
            </div>

            {/* 🟩 RIGHT COLUMN — STEP CONTAINER */}
            <div className="relative overflow-hidden booking-right text-[#ffd6d8e8]">
              {/* STEP 1 — LESSON */}
              <div className="booking-step booking-step-lesson">
                <h2 className="text-xl font-semibold mb-6">
                  Select Lesson Type
                </h2>

                <div className="grid gap-4 md:grid-row-3">
                  {lessonTypes.map((lesson) => {
                    const isSelected = selectedLesson?.id === lesson.id;

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => selectLesson(lesson)}
                        className={`border rounded-lg p-6 w-200 cursor-pointer hover:bg-[#e2abd046] duration-200 ${
                          isSelected ? "bg-[#e2abd046]" : ""
                        }`}
                      >
                        <article className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">{lesson.title}</h3>
                            <p className="text-sm text-gray-400">
                              Duration: {lesson.duration} mins
                            </p>
                          </div>

                          <span className="px-4 py-2 rounded bg-black text-white">
                            {isSelected ? "Selected" : "Select"}
                          </span>
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* STEP 2 — DATE */}

              <div className="booking-step booking-step-date opacity-0">
                <h2 className="text-xl font-semibold mb-6">Select Date</h2>
                <Calendar22 />
                {selectedDate && (
                  <div className="flex gap-3 flex-wrap">
                    {slots.map((slot, index) => {
                      const isSelected =
                        selectedTimeSlot?.date === slot.date &&
                        selectedTimeSlot?.start === slot.start &&
                        selectedTimeSlot?.end === slot.end;

                      const booked = isSlotBooked(slot);

                      return (
                        <button
                          key={index}
                          disabled={booked}
                          onClick={() => !booked && selectTimeSlot(slot)}
                          className={`px-4 py-2 rounded border cursor-pointer ${
                            isSelected
                              ? "bg-gray-300 text-black"
                              : "bg-black text-white"
                          } ${booked && "bg-gray-600 text-black"}`}
                        >
                          {getWeekday(selectedDate)} • {slot.start} – {slot.end}
                          {/* {slot.start} – {slot.end} */}
                          {booked && " (Booked)"}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* STEP 3 — SUMMARY */}
              <div className="booking-step booking-step-summary hidden">
                <h2 className="text-xl font-semibold mb-6">Booking Summary</h2>

                <div className="border rounded-lg p-4 max-w-md">
                  <p>
                    <strong>Instructor:</strong> {selectedInstructor.name}
                  </p>
                  <p>
                    <strong>Lesson:</strong> {selectedLesson?.title}
                  </p>
                  <p>
                    <strong>Time:</strong>{" "}
                    {selectedTimeSlot &&
                      `${new Date(selectedTimeSlot.date).toDateString()} • ${
                        selectedTimeSlot.start
                      } – ${selectedTimeSlot.end}`}
                  </p>

                  <button
                    onClick={() => {
                      addBooking({
                        id: crypto.randomUUID(),
                        instructor: selectedInstructor,
                        lesson: selectedLesson!,
                        date: selectedTimeSlot!.date,
                        timeSlot: selectedTimeSlot!,
                      });
                      resetBooking();
                      router.push("/bookings");
                    }}
                    className="mt-4 px-4 py-2 bg-black text-white rounded"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Bookings;
