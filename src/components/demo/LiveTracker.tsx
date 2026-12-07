"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { cn } from "@/lib/cn";
import { DOGS, WALKERS } from "@/lib/data";
import { clock, km, pace, timeOfDay } from "@/lib/format";
import { pointAt } from "@/lib/route";
import { TIME_SCALE, useWalkSimulation } from "@/lib/useWalkSimulation";
import { MessageCircle, Pause, Play, RotateCcw, Siren, SkipForward } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AppFrame } from "./AppFrame";
import type { Booking } from "./booking/types";
import { DogPhoto } from "./DogPhoto";
import { EVENT_ICON, EVENT_TONE } from "./eventIcons";
import { MessageSheet, replyFor, type ChatMessage } from "./MessageSheet";
import { ReportCard } from "./ReportCard";
import { SosSheet } from "./SosSheet";
import { WalkMap, type MapPin } from "./WalkMap";

const PIN_KINDS = new Set(["water", "photo", "pee", "poop"]);

export function LiveTracker({
  top,
  booking,
  onBookAgain,
}: {
  top: ReactNode;
  booking: Booking;
  onBookAgain: () => void;
}) {
  const dog = DOGS.find((d) => d.id === booking.dogId) ?? DOGS[0];
  const walker = WALKERS.find((w) => w.id === booking.walkerId) ?? WALKERS[0];
  const first = walker.name.split(" ")[0];
  const reduce = useReducedMotion();

  const { model, snapshot, sim, playing, setPlaying, speed, setSpeed, reset, skipToPickup } = useWalkSimulation({
    duration: booking.duration,
  });

  const [messageOpen, setMessageOpen] = useState(false);
  const [sosOpen, setSosOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, from: "walker", text: `Hi! I’m on my way to pick up ${dog.name}. See you in a few minutes.`, time: "7:04 am" },
  ]);
  const nextId = useRef(2);

  // pause the walk while a sheet is open, then resume
  const wasPlaying = useRef(false);
  const anySheet = messageOpen || sosOpen;
  useEffect(() => {
    if (anySheet) {
      wasPlaying.current = playing;
      setPlaying(false);
    } else if (wasPlaying.current) {
      setPlaying(true);
      wasPlaying.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anySheet]);

  const send = useCallback(
    (text: string) => {
      const now = timeOfDay(sim);
      setMessages((m) => [...m, { id: nextId.current++, from: "me", text, time: now }]);
      setTyping(true);
      window.setTimeout(() => {
        setTyping(false);
        setMessages((m) => [...m, { id: nextId.current++, from: "walker", text: replyFor(text, dog.name), time: now }]);
      }, 1400);
    },
    [sim, dog.name],
  );

  // a toast for the newest event, shown for about 3.5 real seconds
  const latest = snapshot.fired[snapshot.fired.length - 1];
  const toast = latest && sim - latest.at < 3.5 * TIME_SCALE * speed ? latest : undefined;

  const pins: MapPin[] = useMemo(
    () =>
      snapshot.fired
        .filter((e) => PIN_KINDS.has(e.def.kind))
        .map((e) => ({ id: e.def.id, kind: e.def.kind, at: pointAt(model.route, e.def.at * model.route.length).point })),
    [snapshot.fired, model.route],
  );

  const approaching = snapshot.phase === "approaching";
  const done = snapshot.phase === "done";
  const feed = [...snapshot.fired].reverse();
  const waterMl = snapshot.fired.some((e) => e.def.kind === "water") ? 150 : 0;
  const count = (k: string) => snapshot.fired.filter((e) => e.def.kind === k).length;

  const stats = approaching
    ? [
        { label: "Arriving in", value: clock(snapshot.etaSeconds) },
        { label: "Walk length", value: `${booking.duration} min` },
        { label: "Walker", value: `${walker.distanceM} m away` },
      ]
    : [
        { label: "Elapsed", value: clock(snapshot.elapsed) },
        { label: "Distance", value: `${km(snapshot.distance)} km` },
        {
          label: "Live pace",
          value: done ? pace(null) : snapshot.livePace ? pace(snapshot.livePace) : "Paused",
          unit: snapshot.livePace ? "/km" : "",
        },
      ];

  const panel = (
    <div className="pt-1 lg:pt-4">
      {/* status */}
      <div className="flex items-center gap-3.5">
        <Avatar initials={walker.initials} hue={walker.hue} size={48} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-semibold tracking-[-0.01em]">
            {approaching ? `${first} is on the way` : done ? `${dog.name} is home` : `${first} is walking ${dog.name}`}
          </p>
          <p className="flex items-center gap-2 text-[14px] text-mute" aria-live="polite">
            {!done && (
              <span className="relative flex size-2">
                <span
                  className={cn(
                    "absolute inline-flex size-full rounded-full opacity-60",
                    approaching ? "bg-collar" : "bg-park",
                    playing && "animate-ping",
                  )}
                />
                <span className={cn("relative inline-flex size-2 rounded-full", approaching ? "bg-collar" : "bg-park")} />
              </span>
            )}
            {snapshot.status}
            {!playing && !done && " (paused)"}
          </p>
        </div>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-label="Walk progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(snapshot.progress * 100)}>
        <div className="h-full rounded-full bg-park transition-[width] duration-200" style={{ width: `${snapshot.progress * 100}%` }} />
      </div>

      {/* HUD */}
      <dl className="mt-4 grid grid-cols-3">
        {stats.map((s, i) => (
          <div key={s.label} className={cn("pr-2", i > 0 && "border-l border-[var(--line)] pl-3")}>
            <dt className="text-caption text-mute">{s.label}</dt>
            <dd className="tabular font-display text-[24px] leading-tight font-semibold tracking-[-0.03em] whitespace-nowrap">
              {s.value}
              {"unit" in s && s.unit && <span className="ml-0.5 text-[14px] font-medium text-mute">{s.unit}</span>}
            </dd>
          </div>
        ))}
      </dl>
      {!approaching && (
        <p className="mt-2 text-caption text-mute">
          Average pace {pace(snapshot.avgPace)} /km, planned route {km(model.route.length)} km
        </p>
      )}

      {/* actions */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="glass" onClick={() => setMessageOpen(true)}>
          <MessageCircle className="size-[18px]" aria-hidden /> Message {first}
        </Button>
        <Button
          variant="glass"
          className="text-sos"
          onClick={() => setSosOpen(true)}
        >
          <Siren className="size-[18px]" aria-hidden /> Emergency SOS
        </Button>
      </div>

      {/* simulation controls */}
      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-[18px] bg-[var(--line)] p-2">
        <button
          type="button"
          onClick={() => (done ? reset(0) : setPlaying(!playing))}
          aria-label={done ? "Replay walk" : playing ? "Pause simulation" : "Resume simulation"}
          className="grid size-10 place-items-center rounded-full bg-ink text-ground"
        >
          {done ? <RotateCcw className="size-4" /> : playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
        <Segmented<"1" | "2" | "4">
          size="sm"
          label="Simulation speed"
          value={String(speed) as "1" | "2" | "4"}
          onChange={(v) => setSpeed(Number(v))}
          options={[
            { value: "1", label: "1×" },
            { value: "2", label: "2×" },
            { value: "4", label: "4×" },
          ]}
        />
        {approaching && (
          <button
            type="button"
            onClick={skipToPickup}
            className="ml-auto flex h-10 items-center gap-1.5 rounded-full px-3 text-[14px] font-medium text-ink-2 hover:text-ink"
          >
            <SkipForward className="size-4" aria-hidden /> Skip to pickup
          </button>
        )}
        <span className="w-full px-1 text-caption text-mute">Simulated: a {booking.duration}-minute walk plays in about {Math.round((booking.duration * 60) / 30)} seconds at 1×.</span>
      </div>

      {done && (
        <div className="mt-6">
          <ReportCard
            dog={dog}
            walker={walker}
            rateable
            when={`Today, ${timeOfDay(model.approachSeconds)}–${timeOfDay(model.total)}`}
            stats={{
              distance: model.route.length,
              seconds: model.walkSeconds,
              water: waterMl,
              pee: count("pee"),
              poop: count("poop"),
              photos: 2,
            }}
          />
          <Button size="lg" className="mt-4 w-full" onClick={onBookAgain}>
            Book another walk
          </Button>
        </div>
      )}

      {/* activity feed */}
      <h2 className="mt-7 text-[17px] font-semibold">Walk activity</h2>
      {feed.length === 0 ? (
        <p className="mt-2 text-[15px] text-mute">
          Updates from {first} appear here: pickup, breaks, photos and drop-off.
        </p>
      ) : (
        <ol className="mt-3 space-y-2.5" aria-live="polite">
          <AnimatePresence initial={false}>
            {feed.map(({ def, at }) => {
              const Icon = EVENT_ICON[def.kind];
              return (
                <motion.li
                  key={def.id}
                  layout={!reduce}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="flex gap-3 rounded-[18px] bg-[var(--glass)] p-3"
                >
                  <span className={cn("grid size-9 shrink-0 place-items-center rounded-full", EVENT_TONE[def.kind])}>
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[15px] font-semibold">{def.title}</p>
                      <time className="tabular shrink-0 text-caption text-mute">{timeOfDay(at)}</time>
                    </div>
                    <p className="text-[14px] text-ink-2">{def.detail(dog.name)}</p>
                    {(def.kind === "photo" || def.kind === "pickup") && (
                      <DogPhoto
                        dog={dog}
                        variant={def.kind === "photo" ? "stick" : "park"}
                        className="mt-2.5 aspect-[4/3] w-full max-w-[260px] rounded-[12px]"
                      />
                    )}
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
      )}
    </div>
  );

  const ToastIcon = toast ? EVENT_ICON[toast.def.kind] : null;

  return (
    <>
      <AppFrame
        top={top}
        panelLabel="Live walk"
        defaultSnap="peek"
        peek={330}
        panel={panel}
        overlay={
          <AnimatePresence>
            {toast && ToastIcon && (
              <motion.div
                key={toast.def.id}
                role="status"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="glass-strong flex max-w-[340px] items-center gap-3 rounded-[20px] p-2.5 pr-4"
              >
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-full", EVENT_TONE[toast.def.kind])}>
                  <ToastIcon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-[15px] font-semibold">{toast.def.title}</span>
                  <span className="block text-[13px] leading-snug text-mute">{toast.def.detail(dog.name)}</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        }
        map={(fit) => {
          const pts = approaching ? [...model.route.points, ...model.approach.points] : model.route.points;
          const { viewBox, upp } = fit(pts, 70);
          return (
            <WalkMap
              route={model.route}
              approach={approaching ? model.approach : undefined}
              approached={approaching ? sim * 1.5 : undefined}
              walked={snapshot.distance}
              marker={{ at: snapshot.position, heading: snapshot.heading }}
              pins={pins}
              viewBox={viewBox}
              scale={upp * 0.9}
              labelScale={upp * 0.55}
              className="size-full"
              title={`Live map of ${dog.name}’s walk around Defence Colony Park`}
            />
          );
        }}
      />
      <MessageSheet
        open={messageOpen}
        onClose={() => setMessageOpen(false)}
        walker={walker}
        messages={messages}
        onSend={send}
        typing={typing}
      />
      <SosSheet open={sosOpen} onClose={() => setSosOpen(false)} walker={walker} />
    </>
  );
}
