"use client";

import { LinkButton } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { cn } from "@/lib/cn";
import { CONVENIENCE_FEE, DURATIONS, PLANS } from "@/lib/data";
import { inr } from "@/lib/format";
import { useRoutes } from "@/lib/routes";
import { Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

type Mode = "on-demand" | "monthly";

const cardMotion = (i: number, reduce: boolean | null) => ({
  initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 },
  transition: { type: "spring" as const, stiffness: 380, damping: 32, delay: i * 0.05 },
});

export function PricingToggle() {
  const [mode, setMode] = useState<Mode>("monthly");
  const routes = useRoutes();
  const reduce = useReducedMotion();

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-[40rem] text-center">
          <h2 id="pricing-title" className="text-title font-bold">
            One clear price for every walk.
          </h2>
          <p className="mt-4 text-[18px] text-ink-2">
            Book a walk when you need one, or put your dog on a plan with the same walker every day.
          </p>
          <Segmented<Mode>
            className="mt-8"
            label="Pricing type"
            value={mode}
            onChange={setMode}
            options={[
              { value: "on-demand", label: "On demand" },
              { value: "monthly", label: "Monthly plans" },
            ]}
          />
        </div>

        <div className="relative mt-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {mode === "on-demand" ? (
              <motion.div key="od" className="grid gap-4 md:grid-cols-3">
                {DURATIONS.map((d, i) => (
                  <motion.article
                    key={d.minutes}
                    {...cardMotion(i, reduce)}
                    className={cn("glass flex flex-col rounded-[24px] p-6 sm:p-7", d.minutes === 45 && "glass-strong")}
                  >
                    <h3 className="text-[19px] font-semibold">{d.minutes}-minute walk</h3>
                    <p className="mt-1 text-[15px] text-mute">{d.blurb}</p>
                    <p className="mt-6 flex items-baseline gap-1.5">
                      <span className="tabular font-display text-[44px] leading-none font-bold tracking-[-0.04em]">
                        {inr(d.price)}
                      </span>
                      <span className="text-[15px] text-mute">a walk</span>
                    </p>
                    <ul className="mt-6 mb-8 space-y-2.5 text-[15px] text-ink-2">
                      <li className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-park" aria-hidden /> Live GPS and report card
                      </li>
                      <li className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-park" aria-hidden /> A walker at your door within 30 minutes
                      </li>
                    </ul>
                    <LinkButton href={routes.demo} variant={d.minutes === 45 ? "primary" : "glass"} className="mt-auto w-full">
                      Book {d.minutes} minutes
                    </LinkButton>
                  </motion.article>
                ))}
              </motion.div>
            ) : (
              <motion.div key="plans" className="mx-auto grid max-w-[860px] gap-4 md:grid-cols-2">
                {PLANS.map((plan, i) => (
                  <motion.article
                    key={plan.id}
                    {...cardMotion(i, reduce)}
                    className={cn(
                      "flex flex-col rounded-[24px] p-6 sm:p-7",
                      plan.featured ? "glass-strong ring-2 ring-collar" : "glass",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[19px] font-semibold">{plan.name}</h3>
                      {plan.featured && (
                        <span className="rounded-full bg-collar px-3 py-1 text-caption font-semibold text-collar-ink">
                          Most chosen
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[15px] text-mute">{plan.cadence}</p>
                    <p className="mt-6 flex items-baseline gap-1.5">
                      <span className="tabular font-display text-[44px] leading-none font-bold tracking-[-0.04em]">
                        {inr(plan.price)}
                      </span>
                      <span className="text-[15px] text-mute">a month</span>
                    </p>
                    <p className="mt-2 text-[14px] text-park">
                      {inr(plan.price / plan.walksPerMonth)} a walk, {Math.round((1 - plan.price / plan.walksPerMonth / DURATIONS[0].price) * 100)}% less than on demand
                    </p>
                    <ul className="mt-6 mb-8 space-y-2.5 text-[15px] text-ink-2">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex gap-2.5">
                          <Check className="mt-0.5 size-4 shrink-0 text-park" aria-hidden /> {perk}
                        </li>
                      ))}
                    </ul>
                    <LinkButton href={routes.demo} variant={plan.featured ? "primary" : "glass"} className="mt-auto w-full">
                      Start the {plan.name} plan
                    </LinkButton>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-8 text-center text-[14px] text-mute">
          Prices before GST. On-demand walks carry a {inr(CONVENIENCE_FEE)} convenience fee. Plans can be paused for travel
          at any time.
        </p>
      </div>
    </section>
  );
}
