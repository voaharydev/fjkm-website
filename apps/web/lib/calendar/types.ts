export type CalendarEventColor = "blue" | "green" | "orange" | "purple" | "rose";

export type CalendarEvent = {
  id: string;
  title: string;
  dateKey: string;
  time: string;
  color: CalendarEventColor;
  branch?: string;
  description?: string;
  recurring?: boolean;
};

export type RecurrenceFrequency = "weekly" | "monthly";

export type RecurringEventCategory = "fitandremana" | "sampana" | "voamiera";

export type WeekOfMonth = 1 | 2 | 3 | 4 | 5 | "last";

export type RecurringEventRule = {
  id: string;
  title: string;
  time: string;
  frequency: RecurrenceFrequency;
  weekday: number;
  weekOfMonth?: WeekOfMonth;
  shiftIf5Sundays?: boolean;
  color: CalendarEventColor;
  category?: RecurringEventCategory;
  branch?: string;
  description?: string;
  startDateKey?: string;
  endDateKey?: string;
};

export type FetchCalendarResult = {
  events: CalendarEvent[];
  recurringRules: RecurringEventRule[];
  error?: boolean;
};
