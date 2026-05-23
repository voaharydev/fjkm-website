export type CalendarEventColor = "blue" | "green" | "orange" | "purple" | "rose";

export type CalendarEvent = {
  id: string;
  title: string;
  dateKey: string;
  time: string;
  color: CalendarEventColor;
  branch?: string;
  description?: string;
};

export type FetchCalendarResult = {
  events: CalendarEvent[];
  error?: boolean;
};
