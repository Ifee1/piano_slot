"use client";

import { useRouter } from "next/navigation";
import { AvailabilityWindow } from "../data/availability";
import { useBookingStore } from "../store/bookingStore";
import { useState } from "react";

export default function BookingsPage() {
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);

  const { booking, removeBooking } = useBookingStore();

  console.log(booking);
  if (booking.length === 0) {
    return <p className="p-8">No bookings yet.</p>;
  }

  const router = useRouter();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      <div className="space-y-4">
        {booking.map((booking) => (
          <div key={booking.id} className="border rounded-lg p-4">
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
                router.push("/book");
              }}
              className="mt-3 text-red-600 cursor-pointer"
            >
              Cancel Booking
            </button>
          </div>
        ))}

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
