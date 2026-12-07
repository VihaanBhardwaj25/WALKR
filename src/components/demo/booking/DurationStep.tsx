import { cn } from "@/lib/cn";
import { DURATIONS } from "@/lib/data";
import { inr } from "@/lib/format";
import { Timer } from "lucide-react";
import { OptionCard } from "./OptionCard";
import { WHEN_OPTIONS, type Booking } from "./types";

export function DurationStep({ booking, update }: { booking: Booking; update: (b: Partial<Booking>) => void }) {
  return (
    <div>
      <fieldset className="space-y-3">
        <legend className="sr-only">Walk length</legend>
        {DURATIONS.map((d) => (
          <OptionCard
            key={d.minutes}
            name="duration"
            value={String(d.minutes)}
            selected={booking.duration === d.minutes}
            onSelect={() => update({ duration: d.minutes })}
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-[var(--line)]">
              <Timer className="size-5 text-ink-2" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[17px] font-semibold">{d.minutes} minutes</span>
              <span className="block text-[14px] text-mute">{d.blurb}</span>
            </span>
            <span className="tabular ml-auto pl-2 text-[17px] font-semibold whitespace-nowrap">{inr(d.price)}</span>
          </OptionCard>
        ))}
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-[15px] font-medium">When</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {WHEN_OPTIONS.map((w) => {
            const on = booking.when === w;
            return (
              <label
                key={w}
                className={cn(
                  "flex h-11 cursor-pointer items-center rounded-full border px-4 text-[15px] font-medium transition-colors",
                  "has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-collar",
                  on ? "border-ink bg-ink text-ground" : "border-[var(--line)] bg-[var(--glass)] text-ink-2 hover:text-ink",
                )}
              >
                <input type="radio" name="when" className="sr-only" checked={on} onChange={() => update({ when: w })} />
                {w === "Now" ? "Now" : `Today, ${w}`}
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
