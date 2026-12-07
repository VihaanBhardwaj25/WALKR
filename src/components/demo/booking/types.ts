import type { Duration } from "@/lib/data";

export type Booking = {
  dogId: string;
  duration: Duration;
  walkerId: string;
  when: string;
  notes: string;
};

export const WHEN_OPTIONS = ["Now", "6:30 pm", "7:00 pm", "7:30 pm"] as const;
