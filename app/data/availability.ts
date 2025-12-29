export type AvailabilityWindow = {
  date: string;
  start: string;
  end: string;
};

export const availability: Record<string, AvailabilityWindow[]> = {
  "inst-1": [
    { date: "2025-01-10", start: "10:00", end: "14:00" },
    { date: "2025-01-12", start: "09:00", end: "12:00" },
  ],

  "inst-2": [
    { date: "2025-01-11", start: "11:00", end: "15:00" },
    { date: "2025-01-13", start: "10:00", end: "13:00" },
  ],

  "inst-3": [
    { date: "2025-01-10", start: "10:00", end: "13:00" },
    { date: "2025-01-14", start: "12:00", end: "16:00" },
  ],
};
