export const calendarSampleData = `
// type CalendarActivity = { date: string; value: number }

const data: CalendarActivity[] = [
  { date: "2025-01-01", value: 3 },
  { date: "2025-01-02", value: 7 },
  { date: "2025-01-03", value: 0 },
  { date: "2025-01-04", value: 12 },
  { date: "2025-01-05", value: 1 },
  { date: "2025-01-06", value: 22 },
  { date: "2025-01-07", value: 15 },
  // ... one { date, value } per day
  // Missing dates are auto-filled with value: 0
  { date: "2025-12-30", value: 8 },
  { date: "2025-12-31", value: 5 },
];
`;
export { default as calendarBasicCode } from "@/examples/calendar.tsx?raw";
