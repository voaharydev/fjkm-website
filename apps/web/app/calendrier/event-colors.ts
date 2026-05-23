import type { CalendarEvent } from "@/lib/calendar/types";

export const eventColorClasses: Record<CalendarEvent["color"], string> = {
  blue: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  green: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  orange: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
  purple: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  rose: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

export const eventDotClasses: Record<CalendarEvent["color"], string> = {
  blue: "bg-blue-500",
  green: "bg-emerald-500",
  orange: "bg-orange-500",
  purple: "bg-violet-500",
  rose: "bg-rose-500",
};
