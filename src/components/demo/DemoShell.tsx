"use client";

import { DOGS, WALKERS } from "@/lib/data";
import { useState } from "react";
import { BookingFlow } from "./booking/BookingFlow";
import type { Booking } from "./booking/types";
import { LiveTracker } from "./LiveTracker";
import { TopBar, type Role } from "./TopBar";
import { WalkerView } from "./walker/WalkerView";

const DEFAULT_BOOKING: Booking = {
  dogId: DOGS[0].id,
  duration: 45,
  walkerId: WALKERS[0].id,
  when: "Now",
  notes: DOGS[0].notes,
};

export function DemoShell({ initialLive = false }: { initialLive?: boolean }) {
  const [role, setRole] = useState<Role>("customer");
  const [screen, setScreen] = useState<"book" | "live">(initialLive ? "live" : "book");
  const [booking, setBooking] = useState<Booking>(DEFAULT_BOOKING);
  // a new key restarts the live walk whenever a walk is booked or simulated
  const [walkKey, setWalkKey] = useState(0);

  const top = <TopBar role={role} onRole={setRole} />;

  function startLive(next?: Booking) {
    if (next) setBooking(next);
    setWalkKey((k) => k + 1);
    setScreen("live");
    setRole("customer");
  }

  if (role === "walker") {
    return (
      <WalkerView
        top={top}
        onWatchAsOwner={() =>
          startLive({ dogId: "coco", duration: 45, walkerId: "arjun", when: "Now", notes: DOGS[1].notes })
        }
      />
    );
  }

  if (screen === "live") {
    return <LiveTracker key={walkKey} top={top} booking={booking} onBookAgain={() => setScreen("book")} />;
  }

  return (
    <BookingFlow
      top={top}
      booking={booking}
      setBooking={setBooking}
      onBooked={() => startLive()}
      onSimulate={() => startLive(DEFAULT_BOOKING)}
    />
  );
}
