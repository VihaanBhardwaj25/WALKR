import { DOGS } from "@/lib/data";
import { DogFace } from "../DogPhoto";
import { OptionCard } from "./OptionCard";
import type { Booking } from "./types";

export function DogStep({ booking, update }: { booking: Booking; update: (b: Partial<Booking>) => void }) {
  return (
    <div className="space-y-3">
      <fieldset className="space-y-3">
        <legend className="sr-only">Choose a dog</legend>
        {DOGS.map((dog) => (
          <OptionCard
            key={dog.id}
            name="dog"
            value={dog.id}
            selected={booking.dogId === dog.id}
            onSelect={() => update({ dogId: dog.id, notes: dog.notes })}
          >
            <DogFace dog={dog} />
            <span className="min-w-0">
              <span className="block text-[17px] font-semibold">{dog.name}</span>
              <span className="block text-[14px] text-mute">
                {dog.breed}, {dog.size.toLowerCase()}, {dog.age}
              </span>
              <span className="mt-0.5 block text-[14px] text-ink-2">{dog.temperament}</span>
            </span>
          </OptionCard>
        ))}
      </fieldset>
      <div className="pt-2">
        <label htmlFor="walker-notes" className="text-[15px] font-medium">
          Notes for your walker
        </label>
        <textarea
          id="walker-notes"
          rows={3}
          value={booking.notes}
          onChange={(e) => update({ notes: e.target.value })}
          className="mt-2 w-full resize-none rounded-[16px] border border-[var(--line)] bg-[var(--glass)] p-3.5 text-[16px] leading-snug outline-none focus:border-collar"
        />
      </div>
    </div>
  );
}
