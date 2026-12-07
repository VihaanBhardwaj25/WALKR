import { CONVENIENCE_FEE, DOGS, DURATIONS, WALKERS } from "@/lib/data";
import { inr } from "@/lib/format";
import { ShieldCheck } from "lucide-react";
import { DogFace } from "../DogPhoto";
import { WalkerSummary } from "../WalkerCard";
import type { Booking } from "./types";

export function bookingTotal(b: Booking) {
  const price = DURATIONS.find((d) => d.minutes === b.duration)?.price ?? 0;
  return { price, fee: CONVENIENCE_FEE, total: price + CONVENIENCE_FEE };
}

export function ConfirmStep({ booking }: { booking: Booking }) {
  const dog = DOGS.find((d) => d.id === booking.dogId) ?? DOGS[0];
  const walker = WALKERS.find((w) => w.id === booking.walkerId) ?? WALKERS[0];
  const { price, fee, total } = bookingTotal(booking);

  return (
    <div className="space-y-4">
      <div className="rounded-[20px] border border-[var(--line)] bg-[var(--glass)] p-4">
        <div className="flex items-center gap-3.5">
          <DogFace dog={dog} size={48} />
          <div>
            <p className="text-[17px] font-semibold">
              {dog.name}, {booking.duration} minutes
            </p>
            <p className="text-[14px] text-mute">
              {booking.when === "Now" ? "Pickup in about " + walker.etaMin + " minutes" : `Pickup today at ${booking.when}`}
            </p>
          </div>
        </div>
        {booking.notes.trim() && (
          <p className="mt-3 rounded-[12px] bg-[var(--line)] px-3 py-2.5 text-[14px] text-ink-2">{booking.notes}</p>
        )}
      </div>

      <div className="rounded-[20px] border border-[var(--line)] bg-[var(--glass)] p-4">
        <WalkerSummary walker={walker} compact />
      </div>

      <dl className="space-y-2.5 rounded-[20px] border border-[var(--line)] bg-[var(--glass)] p-4 text-[15px]">
        <div className="flex justify-between gap-3">
          <dt className="text-ink-2">{booking.duration}-minute walk</dt>
          <dd className="tabular">{inr(price)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-ink-2">Convenience fee</dt>
          <dd className="tabular">{inr(fee)}</dd>
        </div>
        <div className="flex justify-between gap-3 border-t border-[var(--line)] pt-2.5 text-[17px] font-semibold">
          <dt>Total</dt>
          <dd className="tabular">{inr(total)}</dd>
        </div>
        <p className="text-caption text-mute">Before GST. You pay by UPI after the walk.</p>
      </dl>

      <p className="flex gap-2.5 text-[14px] text-ink-2">
        <ShieldCheck className="size-5 shrink-0 text-park" aria-hidden />
        Insured walk with live GPS, a 24×7 safety desk and a free replacement walker if anything changes.
      </p>
    </div>
  );
}
