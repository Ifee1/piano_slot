"use client";

import Image from "next/image";
import { AvailabilityWindow } from "../data/availability";
import { useBookingStore } from "../store/bookingStore";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingsPage() {
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);
  const router = useRouter();
  const { booking, removeBooking } = useBookingStore();

  console.log(booking);
  if (booking.length === 0) {
    return <p className="p-8">No bookings yet.</p>;
  }

  return (
    <main className="p-8 bg-[#26081c71] h-screen overflow-visible">
      <h1 className="text-2xl font-bold mb-6 text-center">My Bookings</h1>

      <div className="flex w-full justify-around gap-4 space-y-8">
        <div className="relative w-120 h-140">
          <Image
            src="/user.jpg"
            alt="user avatar"
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 80vw"
            className="object-center rounded-2xl shadow-2xs shadow-gray-400"
          />
        </div>
        <section className="flex flex-col gap-y-6 w-180 ">
          {booking.map((booking) => (
            <div
              key={booking.id}
              className="border rounded-lg p-4 hover:bg-[#3d0d2d71]"
            >
              <p>
                <strong>Instructor:</strong> {booking.instructor.name}
              </p>

              <p>
                <strong>Lesson:</strong> {booking.lesson.title}
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {new Date(booking.timeSlot.date).toDateString()} •{" "}
                {booking.timeSlot.start} – {booking.timeSlot.end}
              </p>

              <button
                onClick={() => {
                  setBookingToCancel(booking.id);
                }}
                className="mt-3 text-red-600 cursor-pointer"
              >
                Cancel Booking
              </button>
            </div>
          ))}
          <button
            onClick={() => router.push("/")}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Go back to Home
          </button>
        </section>

        {bookingToCancel && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm">
              <h2 className="text-lg font-semibold mb-2">Cancel booking?</h2>

              <p className="text-sm text-gray-600 mb-4">
                Are you sure you want to cancel this booking? This action cannot
                be undone.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setBookingToCancel(null)}
                  className="px-4 py-2 border rounded"
                >
                  No
                </button>

                <button
                  onClick={() => {
                    removeBooking(bookingToCancel);
                    setBookingToCancel(null);
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Yes, cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
