import type { Metadata } from "next";
import { CalendrierClient } from "./calendrier-client";
import { fetchCalendarEvents, isCalendarConfigured } from "@/lib/calendar/fetch-events";

export const metadata: Metadata = {
  title: "Alimanaka | FJKM Quebec",
  description: "Topimaso amin'ireo fandaharam-potoana sy fotoana ho avy ato amin'ny FJKM Quebec.",
};

export default async function AlimanakaPage() {
  const { events, recurringRules, error } = await fetchCalendarEvents();

  return (
    <CalendrierClient
      configured={isCalendarConfigured()}
      fetchError={error}
      initialEvents={events}
      recurringRules={recurringRules}
    />
  );
}
