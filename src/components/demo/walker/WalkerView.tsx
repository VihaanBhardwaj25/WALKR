"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { HOME, SOP_STEPS, UPCOMING_WALKS, WALKERS, WALKER_WEEK, ZONE_HOMES } from "@/lib/data";
import { inr } from "@/lib/format";
import { Check, Clock, MapPin, Navigation, Star, TrendingUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { AppFrame } from "../AppFrame";
import { WalkMap } from "../WalkMap";

const me = WALKERS[0];
const TODAY_EARNED = 1640;
const TODAY_WALKS = 7;
const WALKER_AT = { x: 1060, y: 760 };

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn("relative h-8 w-[52px] shrink-0 rounded-full transition-colors duration-300", on ? "bg-park" : "bg-[var(--line)]")}
    >
      <motion.span
        className="absolute top-1 left-1 size-6 rounded-full bg-white shadow-[0_2px_8px_rgb(0_0_0/0.25)]"
        animate={{ x: on ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      />
    </button>
  );
}

function Section({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="mt-7">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {aside}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function WalkerView({ top, onWatchAsOwner }: { top: ReactNode; onWatchAsOwner: () => void }) {
  const [online, setOnline] = useState(true);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [started, setStarted] = useState(false);
  const allChecked = SOP_STEPS.every((s) => checked[s.id]);
  const next = UPCOMING_WALKS[0];
  const week = WALKER_WEEK.map((d, i) => (i === WALKER_WEEK.length - 1 ? { ...d, amount: TODAY_EARNED } : d));
  const weekTotal = week.reduce((s, d) => s + d.amount, 0);
  const max = Math.max(...week.map((d) => d.amount));

  const panel = (
    <div className="pt-1 lg:pt-4">
      <div className="flex items-center gap-3.5">
        <Avatar initials={me.initials} hue={me.hue} size={48} />
        <div className="min-w-0 flex-1">
          <p className="text-[17px] font-semibold tracking-[-0.01em]">Good evening, {me.name.split(" ")[0]}</p>
          <p className="text-[14px] text-mute">{online ? "You’re online for the evening shift" : "You’re offline"}</p>
        </div>
        <Switch on={online} onChange={setOnline} label="Available for walks" />
      </div>

      {/* earnings */}
      <div className="mt-5 rounded-[22px] bg-[var(--glass)] p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-caption text-mute">Earned today</p>
            <p className="tabular font-display text-[34px] leading-none font-bold tracking-[-0.04em]">{inr(TODAY_EARNED)}</p>
            <p className="mt-1 text-[14px] text-ink-2">{TODAY_WALKS} walks</p>
          </div>
          <div className="text-right">
            <p className="text-caption text-mute">This week</p>
            <p className="tabular text-[20px] font-semibold tracking-[-0.02em]">{inr(weekTotal)}</p>
            <p className="flex items-center justify-end gap-1 text-[13px] text-park">
              <TrendingUp className="size-3.5" aria-hidden /> 12% on last week
            </p>
          </div>
        </div>
        <div className="mt-4 flex h-[92px] items-end gap-1.5" role="img" aria-label={`Daily earnings this week, ${week.map((d) => `${d.day} ${inr(d.amount)}`).join(", ")}`}>
          {week.map((d, i) => {
            const today = i === week.length - 1;
            return (
              <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <motion.div
                  className={cn("w-full rounded-[6px]", today ? "bg-collar" : "bg-[color-mix(in_oklab,var(--ink)_16%,transparent)]")}
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.amount / max) * 72}px` }}
                  transition={{ type: "spring", stiffness: 200, damping: 26, delay: i * 0.03 }}
                />
                <span className={cn("text-[12px]", today ? "font-semibold text-ink" : "text-mute")}>{today ? "Today" : d.day}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 border-t border-[var(--line)] pt-3 text-[14px] text-ink-2">
          Next payout on Tuesday to your bank account, {inr(weekTotal)}.
        </p>
      </div>

      {/* zone */}
      <Section title="Your zone" aside={<Badge tone="collar">Indiranagar cell</Badge>}>
        <dl className="grid grid-cols-3 gap-2">
          {[
            { label: "Busy time", value: "78%", icon: Clock },
            { label: "Between walks", value: "6 min", icon: Navigation },
            { label: "Rating", value: me.rating.toFixed(1), icon: Star },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-[16px] bg-[var(--glass)] p-3">
              <dt className="flex items-center gap-1.5 text-caption text-mute">
                <Icon className="size-3.5" aria-hidden /> {label}
              </dt>
              <dd className="tabular mt-0.5 text-[20px] font-semibold tracking-[-0.02em]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[14px] text-mute">
          All of tonight’s walks are inside your home zone, so you walk dogs instead of commuting.
        </p>
      </Section>

      {/* SOP */}
      <Section title={`Before ${next.dog}’s walk`} aside={<span className="text-[14px] text-mute">{next.time}</span>}>
        <AnimatePresence mode="wait" initial={false}>
          {!started ? (
            <motion.div key="checklist" exit={{ opacity: 0, y: -8 }}>
              <ul className="space-y-2">
                {SOP_STEPS.map((step) => {
                  const on = !!checked[step.id];
                  return (
                    <li key={step.id}>
                      <label
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-[16px] border p-3 transition-colors",
                          "has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-collar",
                          on ? "border-park bg-park-soft" : "border-[var(--line)] bg-[var(--glass)]",
                        )}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={on}
                          onChange={() => setChecked((c) => ({ ...c, [step.id]: !c[step.id] }))}
                        />
                        <span
                          aria-hidden
                          className={cn(
                            "grid size-6 shrink-0 place-items-center rounded-[8px] border-2 transition-colors",
                            on ? "border-park bg-park text-white" : "border-[var(--mute)]/40",
                          )}
                        >
                          {on && <Check className="size-4" strokeWidth={3} />}
                        </span>
                        <span>
                          <span className="block text-[15px] font-medium">{step.label}</span>
                          <span className="block text-[13px] text-mute">{step.detail}</span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              <Button size="lg" className="mt-3 w-full" disabled={!allChecked || !online} onClick={() => setStarted(true)}>
                {allChecked ? `Start ${next.dog}’s walk` : `${SOP_STEPS.filter((s) => checked[s.id]).length} of ${SOP_STEPS.length} checks done`}
              </Button>
              {!online && <p className="mt-2 text-center text-[14px] text-mute">Go online to start walks.</p>}
            </motion.div>
          ) : (
            <motion.div
              key="started"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="rounded-[18px] bg-park-soft p-4"
            >
              <p className="flex items-center gap-2 text-[16px] font-semibold text-park">
                <Check className="size-5" strokeWidth={3} aria-hidden /> {next.dog}’s walk has started
              </p>
              <p className="mt-1 text-[14px] text-ink-2">
                GPS is live. {next.dog}’s owner can follow the walk and message you.
              </p>
              <Button variant="glass" className="mt-3 w-full" onClick={onWatchAsOwner}>
                See what the owner sees
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Section>

      {/* upcoming */}
      <Section title="Tonight’s walks">
        <ul className="space-y-2">
          {UPCOMING_WALKS.map((w, i) => (
            <li key={w.id} className="flex items-center gap-3 rounded-[16px] bg-[var(--glass)] p-3">
              <span className="tabular w-[62px] shrink-0 text-[14px] font-semibold">{w.time}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-medium">
                  {w.dog}, {w.minutes} min
                </span>
                <span className="flex items-center gap-1 truncate text-[13px] text-mute">
                  <MapPin className="size-3.5 shrink-0" aria-hidden /> {w.address}
                </span>
              </span>
              <span className="text-right">
                <span className="tabular block text-[15px] font-semibold">{inr(w.payout)}</span>
                <span className="block text-[12px] text-mute">
                  {i === 0 && started ? "In progress" : w.plan ? "Plan" : "On demand"}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
      <p className="mt-6 text-caption text-mute">Sample earnings and walks for a walker in the Indiranagar cell.</p>
    </div>
  );

  return (
    <AppFrame
      top={top}
      panelLabel="Walker app"
      defaultSnap="half"
      panel={panel}
      map={(fit) => {
        const { viewBox, upp } = fit([...ZONE_HOMES, WALKER_AT, { x: HOME.x - 560, y: HOME.y }, { x: HOME.x + 480, y: HOME.y }], 40);
        return (
          <WalkMap
            viewBox={viewBox}
            scale={upp * 0.8}
            labelScale={upp * 0.55}
            zone={{ center: HOME, radius: 560 }}
            homes={ZONE_HOMES.slice(1)}
            marker={online ? { at: WALKER_AT, heading: -120 } : null}
            className="size-full"
            title="Your walking zone with tonight’s homes"
          >
            <path
              d={`M${WALKER_AT.x} ${WALKER_AT.y} L${WALKER_AT.x} 700 L${HOME.x} 700`}
              fill="none"
              stroke="var(--collar)"
              strokeWidth={4 * upp}
              strokeDasharray={`${6 * upp} ${6 * upp}`}
              strokeLinecap="round"
            />
          </WalkMap>
        );
      }}
    />
  );
}
