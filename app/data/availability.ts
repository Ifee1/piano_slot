export type AvailabilityWindow = {
  date: string;
  start: string;
  end: string;
};

// export const availability: Record<string, AvailabilityWindow[]> = {
//   "inst-1": [
//     { date: "2025-01-10", start: "10:00", end: "14:00" },
//     { date: "2025-01-12", start: "09:00", end: "12:00" },
//   ],

//   "inst-2": [
//     { date: "2025-01-11", start: "11:00", end: "15:00" },
//     { date: "2025-01-13", start: "10:00", end: "13:00" },
//   ],

//   "inst-3": [
//     { date: "2025-01-10", start: "10:00", end: "13:00" },
//     { date: "2025-01-14", start: "12:00", end: "16:00" },
//   ],
// };

export type AvailabilityRule = {
  start: string;
  end: string;
};

export type WeeklyAvailability = {
  weekday: AvailabilityRule;
  saturday: AvailabilityRule;
};

export const weeklyAvailability: WeeklyAvailability = {
  weekday: {
    start: "15:00",
    end: "18:00",
  },
  saturday: {
    start: "07:00",
    end: "15:00",
  },
};

export function getAvailabilityForDate(date: Date) {
  if (!(date instanceof Date)) {
    return null;
  }

  const day = date.getDay(); // 0 = Sun, 6 = Sat

  if (day === 0) return null;
  if (day === 6) return weeklyAvailability.saturday;

  return weeklyAvailability.weekday;
}

export function generateTimeSlots(
  date: string,
  start: string,
  end: string,
  intervalMinutes = 30
): AvailabilityWindow[] {
  const slots: AvailabilityWindow[] = [];

  let current = timeToMinutes(start);
  const endMinutes = timeToMinutes(end);

  while (current + intervalMinutes <= endMinutes) {
    const slotStart = minutesToTime(current);
    const slotEnd = minutesToTime(current + intervalMinutes);

    slots.push({
      date,
      start: slotStart,
      end: slotEnd,
    });

    current += intervalMinutes;
  }

  return slots;
}

function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function minutesToTime(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
