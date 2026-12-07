import { Badge } from "@/components/ui/Badge";
import { DOGS, WALKERS, type Dog, type Walker } from "@/lib/data";
import { Footprints } from "lucide-react";
import { WalkerSummary } from "../WalkerCard";
import { OptionCard } from "./OptionCard";
import type { Booking } from "./types";

export function isBestMatch(walker: Walker, dog: Dog) {
  const breed = dog.breed.split(" ")[0].toLowerCase();
  return walker.experience.some((e) => {
    const exp = e.toLowerCase();
    return exp.startsWith(breed) || (dog.size === "Large" && exp.includes("large"));
  });
}

export function WalkerStep({ booking, update }: { booking: Booking; update: (b: Partial<Booking>) => void }) {
  const dog = DOGS.find((d) => d.id === booking.dogId) ?? DOGS[0];
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 text-[15px] text-mute">
        Certified walkers within 1 km of your home, closest first.
      </legend>
      {WALKERS.map((w) => (
        <OptionCard
          key={w.id}
          name="walker"
          value={w.id}
          selected={booking.walkerId === w.id}
          onSelect={() => update({ walkerId: w.id })}
        >
          <span className="min-w-0 flex-1">
            <WalkerSummary walker={w} compact />
            <span className="mt-3 flex flex-wrap items-center gap-1.5">
              {isBestMatch(w, dog) && <Badge tone="park">Good with {dog.breed.split(" ")[0]}s</Badge>}
              <Badge>
                <Footprints className="size-3.5" aria-hidden /> {w.distanceM} m away, {w.etaMin} min
              </Badge>
            </span>
            <span className="mt-2 block text-[14px] text-mute">Speaks {w.languages}</span>
          </span>
        </OptionCard>
      ))}
    </fieldset>
  );
}
