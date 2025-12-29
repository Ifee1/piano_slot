"use client";
import Link from "next/link";
import { availability, AvailabilityWindow } from "../data/availability";
import { instructors } from "../data/instructor";
import { lessonTypes } from "../data/lessonType";
import { useBookingStore } from "../store/bookingStore";
import { useRouter } from "next/navigation";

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

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Book a Piano Lesson</h1>
      <div className="grid gap-4 grid-cols-3">
        {instructors.map((inst) => {
          const isSelected = selectedInstructor?.id === inst.id;
          return (
            <div
              key={inst.id}
              className={`border rounded-lg p-4 ${
                isSelected ? "border-black" : ""
              }`}
            >
              <h2 className="font-semibold text-lg">{inst.name}</h2>

              <p className="text-sm text-gray-600">{inst.experience}</p>

              <p className="mt-2 text-sm">{inst.bio}</p>

              <button
                onClick={() => selectInstructor(inst)}
                className={`mt-4 px-4 py-2 rounded cursor-pointer ${
                  isSelected ? "bg-gray-300 text-black" : "bg-black text-white"
                }`}
              >
                {isSelected ? "Selected" : "Select Instructor"}
              </button>
            </div>
          );
        })}

        {selectedInstructor && (
          <>
            <h2 className="text-xl font-semibold mt-10 mb-4">
              Select Lesson Type
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
              {lessonTypes.map((lesson) => {
                const isSelected = selectedLesson?.id === lesson.id;

                return (
                  <div
                    key={lesson.id}
                    className={`border rounded-lg p-4 ${
                      isSelected ? "border-black" : ""
                    }`}
                  >
                    <h3 className="font-medium">{lesson.title}</h3>

                    <p className="text-sm text-gray-600">
                      Duration: {lesson.duration} mins
                    </p>

                    <button
                      onClick={() => selectLesson(lesson)}
                      className={`mt-3 px-4 py-2 rounded cursor-pointer ${
                        isSelected
                          ? "bg-gray-300 text-black"
                          : "bg-black text-white"
                      }`}
                    >
                      {isSelected ? "Selected" : "Select Lesson"}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {selectedInstructor && selectedLesson && (
          <>
            <h2 className="text-xl font-semibold mt-10 mb-4">Select Date</h2>

            <div className="flex gap-3 flex-wrap">
              {selectedInstructor &&
                availability[selectedInstructor.id]?.map((slot, index) => {
                  const isSelected =
                    selectedTimeSlot?.date === slot.date &&
                    selectedTimeSlot?.start === slot.start &&
                    selectedTimeSlot?.end === slot.end;

                  const booked = isSlotBooked(slot);

                  return (
                    <button
                      disabled={booked}
                      key={index}
                      onClick={() => {
                        if (!booked) selectTimeSlot(slot);
                      }}
                      className={`px-4 py-2 rounded border cursor-pointer ${
                        isSelected
                          ? "bg-gray-300 text-black"
                          : "bg-black text-white"
                      } ${booked && "bg-gray-600 text-black"}`}
                    >
                      {new Date(slot.date).toDateString()} • {slot.start} –{" "}
                      {slot.end}
                      {booked && " (Booked)"}
                    </button>
                  );
                })}
            </div>
          </>
        )}

        {selectedInstructor && selectedLesson && selectedTimeSlot && (
          <>
            <h2 className="text-xl font-semibold mt-12 mb-4">
              Booking Summary
            </h2>

            <div className="border rounded-lg p-4 max-w-md">
              <p>
                <strong>Instructor:</strong> {selectedInstructor.name}
              </p>

              <p>
                <strong>Lesson:</strong> {selectedLesson.title} (
                {selectedLesson.duration} mins)
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {new Date(selectedTimeSlot.date).toDateString()} •{" "}
                {selectedTimeSlot.start} – {selectedTimeSlot.end}
              </p>

              <button
                onClick={() => {
                  addBooking({
                    id: crypto.randomUUID(),
                    instructor: selectedInstructor,
                    lesson: selectedLesson,
                    date: selectedTimeSlot.date,
                    timeSlot: selectedTimeSlot,
                  });
                  resetBooking();
                  router.push("/bookings");
                }}
                className="mt-4 px-4 py-2 bg-black text-white rounded cursor-pointer"
              >
                Confirm Booking
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Bookings;
