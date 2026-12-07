import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import type { Walker } from "@/lib/data";
import { BadgeCheck, Star } from "lucide-react";

export function WalkerSummary({ walker, compact = false }: { walker: Walker; compact?: boolean }) {
  return (
    <div className="flex items-center gap-3.5">
      <Avatar initials={walker.initials} hue={walker.hue} size={compact ? 44 : 52} />
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-[17px] font-semibold tracking-[-0.01em]">
          <span className="truncate">{walker.name}</span>
          <BadgeCheck className="size-[18px] shrink-0 text-collar" aria-label="WALKR Certified" />
        </p>
        <p className="flex items-center gap-1 text-[14px] text-mute">
          <Star className="size-3.5 fill-[#f5b301] text-[#f5b301]" aria-hidden />
          <span className="tabular font-medium text-ink-2">{walker.rating.toFixed(Number.isInteger(Math.round(walker.rating * 100) / 10) ? 1 : 2)}</span>
          <span>({walker.walks.toLocaleString("en-IN")} walks)</span>
        </p>
      </div>
    </div>
  );
}

/** Verification card used on the landing page and in booking. */
export function WalkerCard({ walker, className }: { walker: Walker; className?: string }) {
  return (
    <article className={cn("glass-strong rounded-[22px] p-5", className)}>
      <WalkerSummary walker={walker} />
      <ul className="mt-4 space-y-2">
        {walker.badges.map((b) => (
          <li key={b} className="flex items-center gap-2.5 text-[15px]">
            <span className="grid size-6 place-items-center rounded-full bg-park-soft text-park">
              <BadgeCheck className="size-4" aria-hidden />
            </span>
            {b}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[14px] text-mute">Good with</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {walker.experience.map((e) => (
          <span key={e} className="rounded-full bg-[var(--line)] px-2.5 py-1 text-caption font-medium text-ink-2">
            {e}
          </span>
        ))}
      </div>
    </article>
  );
}
