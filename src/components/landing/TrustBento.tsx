import { WalkMap } from "@/components/demo/WalkMap";
import { HOME, ZONE_HOMES } from "@/lib/data";
import { inr } from "@/lib/format";
import { Check, MapPin, Phone, Shield, Stethoscope } from "lucide-react";

const SOP = [
  "Photo at pickup",
  "Leash and harness check",
  "Live GPS the whole way",
  "Water break on longer walks",
  "Bathroom log",
  "Photo moment",
  "Photo at drop-off",
  "Paws wiped, bowl refilled",
  "Report card sent",
];

const FUNNEL = [
  { label: "Applied", value: 100 },
  { label: "Passed eKYC and police check", value: 37 },
  { label: "Passed the 5-day academy", value: 24 },
  { label: "Certified after shadow walks", value: 21 },
];

export function TrustBento() {
  return (
    <section id="safety" aria-labelledby="safety-title" className="px-4 pb-24 sm:px-6 sm:pb-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="max-w-[40rem]">
          <h2 id="safety-title" className="text-title font-bold">
            Built for the moments you worry about.
          </h2>
          <p className="mt-4 text-[18px] text-ink-2">
            You’re handing over a family member and a house key. Every part of WALKR is designed around that.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* SOS */}
          <article className="glass-strong relative overflow-hidden rounded-[28px] p-6 sm:p-8 md:col-span-6 lg:col-span-4 lg:row-span-2">
            <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_auto]">
              <div>
                <h3 className="text-[28px] leading-tight font-bold tracking-[-0.03em] sm:text-[34px]">Help is one press away.</h3>
                <p className="mt-3 max-w-[28rem] text-[17px] text-ink-2">
                  If anything goes wrong on a walk, your walker or you can hold SOS for two seconds. Three things happen at
                  once.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    { icon: Stethoscope, text: "A 24×7 partner vet joins the call" },
                    { icon: MapPin, text: "The walker’s live location is shared with the safety desk" },
                    { icon: Phone, text: "The safety desk calls you within 2 minutes" },
                  ].map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3 text-[16px]">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color-mix(in_oklab,var(--sos)_12%,transparent)] text-sos">
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mx-auto grid size-[200px] place-items-center sm:size-[220px]" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-sos/10" />
                <span className="absolute inset-[14%] rounded-full bg-sos/15" />
                <span className="relative grid size-[52%] place-items-center rounded-full bg-sos text-[26px] font-bold tracking-[0.02em] text-white shadow-[0_20px_50px_-12px_var(--sos)]">
                  SOS
                </span>
              </div>
            </div>
          </article>

          {/* Insurance */}
          <article className="glass rounded-[28px] p-6 md:col-span-3 lg:col-span-2">
            <span className="grid size-11 place-items-center rounded-[14px] bg-park-soft text-park">
              <Shield className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-[21px] leading-tight font-semibold tracking-[-0.02em]">Every walk is insured.</h3>
            <p className="mt-2 text-[15px] text-ink-2">
              Vet bills for an injury on a walk are covered up to {inr(50000)}, with third-party liability on top.
            </p>
          </article>

          {/* Certified funnel */}
          <article className="glass rounded-[28px] p-6 md:col-span-3 lg:col-span-2">
            <h3 className="text-[21px] leading-tight font-semibold tracking-[-0.02em]">1 in 5 applicants is certified.</h3>
            <ul className="mt-4 space-y-2.5">
              {FUNNEL.map((f) => (
                <li key={f.label}>
                  <div className="flex justify-between gap-3 text-[13px] text-mute">
                    <span>{f.label}</span>
                    <span className="tabular">{f.value}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-[var(--line)]">
                    <div className="h-full rounded-full bg-collar" style={{ width: `${f.value}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </article>

          {/* Micro-market */}
          <article className="glass overflow-hidden rounded-[28px] md:col-span-6 lg:col-span-3">
            <div className="p-6 pb-0">
              <h3 className="text-[21px] leading-tight font-semibold tracking-[-0.02em]">Your walker lives nearby.</h3>
              <p className="mt-2 text-[15px] text-ink-2">
                We open one neighbourhood at a time and keep every walker inside a 1.5 km zone. Planned walks start on the
                minute, and on-demand walkers reach you within 30 minutes.
              </p>
            </div>
            <WalkMap
              viewBox="420 300 1000 420"
              zone={{ center: HOME, radius: 360 }}
              homes={ZONE_HOMES.slice(1)}
              labels={false}
              scale={1.6}
              className="mt-4 h-[200px] w-full"
              title="Map of one WALKR zone with the homes its walkers serve"
            />
          </article>

          {/* SOP */}
          <article className="glass rounded-[28px] p-6 md:col-span-6 lg:col-span-3">
            <h3 className="text-[21px] leading-tight font-semibold tracking-[-0.02em]">Nine checks on every walk.</h3>
            <p className="mt-2 text-[15px] text-ink-2">A walk can’t be closed in the walker app until each one is done.</p>
            <ol className="mt-5 grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
              {SOP.map((step) => (
                <li key={step} className="flex items-center gap-2.5 text-[15px]">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-park text-white">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
