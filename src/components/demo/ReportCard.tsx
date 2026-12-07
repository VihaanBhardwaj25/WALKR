"use client";

import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import type { Dog, Walker } from "@/lib/data";
import { clock, km, pace } from "@/lib/format";
import { Star } from "lucide-react";
import { useState } from "react";
import { DogPhoto } from "./DogPhoto";

export type ReportStats = {
  distance: number;
  seconds: number;
  water: number;
  pee: number;
  poop: number;
  photos: number;
};

/** The summary the owner receives after every walk. */
export function ReportCard({
  dog,
  walker,
  stats,
  when = "This morning, 7:10–7:55 am",
  note,
  className,
  rateable = false,
}: {
  dog: Dog;
  walker: Walker;
  stats: ReportStats;
  when?: string;
  note?: string;
  className?: string;
  rateable?: boolean;
}) {
  const [rating, setRating] = useState(0);
  const avg = stats.distance > 0 ? stats.seconds / 60 / (stats.distance / 1000) : null;

  const rows = [
    { label: "Distance", value: `${km(stats.distance)} km` },
    { label: "Duration", value: clock(stats.seconds) },
    { label: "Average pace", value: `${pace(avg)} /km` },
    { label: "Water", value: stats.water > 0 ? `${stats.water} ml` : "None" },
    { label: "Bathroom", value: `${stats.pee} pee, ${stats.poop} poop` },
    { label: "Photos", value: String(stats.photos) },
  ];

  return (
    <article className={cn("glass-strong rounded-[24px] p-5 sm:p-6", className)}>
      <header className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[21px] leading-tight font-semibold tracking-[-0.02em]">{dog.name}’s walk report</h3>
          <p className="text-[14px] text-mute">{when}</p>
        </div>
        <span className="rounded-full bg-park-soft px-3 py-1 text-caption font-semibold text-park">All SOP steps done</span>
      </header>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="text-caption text-mute">{r.label}</dt>
            <dd className="tabular font-display text-[20px] font-semibold tracking-[-0.02em] whitespace-nowrap">{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <DogPhoto dog={dog} variant="stick" className="aspect-[4/3] w-full rounded-[14px]" />
        <DogPhoto dog={dog} variant="home" className="aspect-[4/3] w-full rounded-[14px]" />
      </div>

      <div className="mt-5 flex gap-3 rounded-[16px] bg-[var(--line)] p-3.5">
        <Avatar initials={walker.initials} hue={walker.hue} size={36} />
        <p className="text-[15px] leading-snug text-ink-2">
          {note ??
            `${dog.name} was in a great mood today. Found a stick near the park and carried it most of the way home.`}
          <span className="mt-1 block text-caption text-mute">{walker.name}</span>
        </p>
      </div>

      {rateable && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] font-medium">{rating ? "Thanks, your rating is saved" : `Rate ${walker.name.split(" ")[0]}`}</p>
          <div className="flex" role="radiogroup" aria-label={`Rate ${walker.name}`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                onClick={() => setRating(n)}
                className="grid size-11 place-items-center rounded-full"
              >
                <Star
                  className={cn(
                    "size-6 transition-colors",
                    n <= rating ? "fill-[#f5b301] text-[#f5b301]" : "text-mute",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
