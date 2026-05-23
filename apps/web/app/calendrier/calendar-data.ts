import {
  addDays,
  endOfMonth,
  endOfWeek,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";

export type CalendarEvent = {
  color: "blue" | "green" | "orange" | "purple" | "rose";
  id: number;
  title: string;
  date: Date;
  time: string;
};

export function getMonthDays(month: Date) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
  const days: Date[] = [];

  for (let day = start; day <= end; day = addDays(day, 1)) {
    days.push(day);
  }

  return days;
}

export function getDummyEvents(month: Date): CalendarEvent[] {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  return [
    {
      color: "blue",
      id: 1,
      title: "Fotoam-pivavahana Alahady",
      date: new Date(year, monthIndex, 3),
      time: "10:00",
    },
    {
      color: "green",
      id: 2,
      title: "Fianarana Baiboly",
      date: new Date(year, monthIndex, 9),
      time: "19:00",
    },
    {
      color: "purple",
      id: 3,
      title: "Famerenan-kira",
      date: new Date(year, monthIndex, 15),
      time: "18:30",
    },
    {
      color: "orange",
      id: 4,
      title: "Fivorian'ny sampana",
      date: new Date(year, monthIndex, 21),
      time: "14:00",
    },
    {
      color: "rose",
      id: 5,
      title: "Vavaka an-tserasera",
      date: new Date(year, monthIndex, 27),
      time: "20:00",
    },
    {
      color: "blue",
      id: 6,
      title: "Fotoam-pivavahana Fanasan'ny Tompo",
      date: new Date(year, monthIndex, 10),
      time: "10:00",
    },
    {
      color: "green",
      id: 13,
      title: "Fianarana Baiboly ho an'ny tanora",
      date: new Date(year, monthIndex, 10),
      time: "10:00",
    },
    {
      color: "orange",
      id: 14,
      title: "Fiomanana amin'ny sakafo iombonana",
      date: new Date(year, monthIndex, 10),
      time: "11:30",
    },
    {
      color: "purple",
      id: 15,
      title: "Famerenan-kira fanampiny",
      date: new Date(year, monthIndex, 10),
      time: "11:30",
    },
    {
      color: "rose",
      id: 16,
      title: "Fivoriana fohy aorian'ny fotoam-pivavahana",
      date: new Date(year, monthIndex, 10),
      time: "12:15",
    },
    {
      color: "purple",
      id: 7,
      title: "Atrikasa mozika sy fiderana",
      date: new Date(year, monthIndex, 12),
      time: "16:00",
    },
    {
      color: "green",
      id: 8,
      title: "Fihaonana katekomena",
      date: new Date(year, monthIndex, 14),
      time: "11:30",
    },
    {
      color: "orange",
      id: 9,
      title: "Fandaminana ny hetsika iombonana manaraka",
      date: new Date(year, monthIndex, 21),
      time: "15:30",
    },
    {
      color: "rose",
      id: 10,
      title: "Alim-bavaka",
      date: new Date(year, monthIndex, 24),
      time: "19:30",
    },
    {
      color: "blue",
      id: 11,
      title: "Fandraisana mpikambana vaovao",
      date: new Date(year, monthIndex, 28),
      time: "12:00",
    },
    {
      color: "green",
      id: 12,
      title: "Fitsangatsanganana fifankatiavana",
      date: new Date(year, monthIndex, 30),
      time: "09:30",
    },
  ];
}

export function getCurrentWeekDays(visibleMonth: Date) {
  const today = new Date();
  const referenceDate = isSameMonth(today, visibleMonth) ? today : startOfMonth(visibleMonth);
  const start = startOfWeek(referenceDate, { weekStartsOn: 1 });

  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}
