import type { WalkEventKind } from "@/lib/data";
import { Camera, Droplet, GlassWater, House, Navigation, PawPrint, Trash2, type LucideIcon } from "lucide-react";

export const EVENT_ICON: Record<WalkEventKind, LucideIcon> = {
  pickup: PawPrint,
  pee: Droplet,
  water: GlassWater,
  photo: Camera,
  poop: Trash2,
  turn: Navigation,
  dropoff: House,
};

export const EVENT_TONE: Record<WalkEventKind, string> = {
  pickup: "text-park bg-park-soft",
  pee: "text-[#a16207] bg-[#fef3c7] dark:text-[#facc15] dark:bg-[#3a2f0b]",
  water: "text-[#2563eb] bg-[#dbeafe] dark:text-[#93c5fd] dark:bg-[#132a4d]",
  photo: "text-collar bg-[color-mix(in_oklab,var(--collar)_14%,transparent)]",
  poop: "text-ink-2 bg-[var(--line)]",
  turn: "text-collar bg-[color-mix(in_oklab,var(--collar)_14%,transparent)]",
  dropoff: "text-park bg-park-soft",
};
