import { create } from "zustand";
import { AvailabilityWindow } from "../data/availability";
import { persist } from "zustand/middleware";

type Instructor = {
  id: string;
  name: string;
  experience: string;
  bio: string;
};

type Lesson = {
  id: string;
  title: string;
  duration: number;
};

type Booking = {
  id: string;
  instructor: Instructor;
  lesson: Lesson;
  date: string;
  timeSlot: AvailabilityWindow;
};

type BookingState = {
  selectedInstructor: Instructor | null;
  selectedLesson: Lesson | null;

  selectedTimeSlot: AvailabilityWindow | null;

  selectTimeSlot: (slot: AvailabilityWindow) => void;

  selectInstructor: (instructor: Instructor) => void;
  selectLesson: (lesson: Lesson) => void;

  booking: Booking[];
  addBooking: (booking: Booking) => void;
  removeBooking: (id: string) => void;

  resetBooking: () => void;
};

export const useBookingStore = create(
  persist<BookingState>(
    (set) => ({
      selectedInstructor: null,
      selectedLesson: null,

      selectedTimeSlot: null,

      selectTimeSlot: (slot) =>
        set({
          selectedTimeSlot: slot,
        }),

      selectInstructor: (instructor) =>
        set({
          selectedInstructor: instructor,
          selectedLesson: null,

          selectedTimeSlot: null,
        }),

      selectLesson: (lesson) =>
        set({
          selectedLesson: lesson,

          selectedTimeSlot: null,
        }),

      booking: [],

      addBooking: (booking) =>
        set((state) => ({
          booking: [...state.booking, booking],
        })),

      removeBooking: (id) =>
        set((state) => ({
          booking: state.booking.filter((b) => b.id !== id),
        })),

      resetBooking: () =>
        set({
          selectedInstructor: null,
          selectedLesson: null,

          selectedTimeSlot: null,
        }),
    }),
    {
      name: "booking-storage",

      onRehydrateStorage: () => (state) => {
        state?.resetBooking();
      },
    }
  )
);
