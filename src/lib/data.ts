import type { Point } from "./route";

/* ───────────────────────── Dogs ───────────────────────── */

export type DogSize = "Small" | "Medium" | "Large";

export type Dog = {
  id: string;
  name: string;
  breed: string;
  size: DogSize;
  age: string;
  temperament: string;
  notes: string;
  /** coat colour used for the illustrated avatar */
  coat: string;
  ear: string;
};

export const DOGS: Dog[] = [
  {
    id: "bruno",
    name: "Bruno",
    breed: "Indie",
    size: "Medium",
    age: "3 yrs",
    temperament: "Friendly, pulls near cats",
    notes: "Avoid 6th Cross in the evening: two strays nap there.",
    coat: "#c98a4b",
    ear: "#8a5a2b",
  },
  {
    id: "coco",
    name: "Coco",
    breed: "Labrador Retriever",
    size: "Large",
    age: "5 yrs",
    temperament: "Calm, loves water",
    notes: "Hip care: keep the pace easy and skip the stairs at the park.",
    coat: "#e8c48a",
    ear: "#c79c5c",
  },
  {
    id: "mishti",
    name: "Mishti",
    breed: "Beagle",
    size: "Small",
    age: "2 yrs",
    temperament: "Curious, sniffs everything",
    notes: "Recall is still in training, so keep her on a short lead near the main road.",
    coat: "#f2e4cf",
    ear: "#9a5b2e",
  },
];

/* ──────────────────────── Walkers ──────────────────────── */

export type Walker = {
  id: string;
  name: string;
  initials: string;
  rating: number;
  walks: number;
  distanceM: number;
  etaMin: number;
  since: string;
  experience: string[];
  badges: string[];
  languages: string;
  hue: [string, string];
};

export const WALKERS: Walker[] = [
  {
    id: "arjun",
    name: "Arjun Rao",
    initials: "AR",
    rating: 4.9,
    walks: 1240,
    distanceM: 400,
    etaMin: 5,
    since: "Walking since 2025",
    experience: ["Indies", "Labradors", "Reactive dogs"],
    badges: ["Police verified", "Canine first aid", "Senior walker"],
    languages: "Kannada, English, Hindi",
    hue: ["#2563ff", "#5fd0ff"],
  },
  {
    id: "priya",
    name: "Priya Nair",
    initials: "PN",
    rating: 4.95,
    walks: 860,
    distanceM: 650,
    etaMin: 8,
    since: "Walking since 2025",
    experience: ["Beagles", "Puppies", "Senior dogs"],
    badges: ["Police verified", "Canine first aid"],
    languages: "Malayalam, English, Kannada",
    hue: ["#2f8f5b", "#a8e063"],
  },
  {
    id: "imran",
    name: "Imran Sheikh",
    initials: "IS",
    rating: 4.8,
    walks: 410,
    distanceM: 900,
    etaMin: 11,
    since: "Walking since 2026",
    experience: ["Large breeds", "High-energy dogs"],
    badges: ["Police verified", "Canine first aid"],
    languages: "Hindi, English, Urdu",
    hue: ["#f97316", "#ffd3b5"],
  },
];

/* ──────────────────────── Pricing ──────────────────────── */

export type Duration = 30 | 45 | 60;

export const DURATIONS: { minutes: Duration; price: number; blurb: string }[] = [
  { minutes: 30, price: 249, blurb: "A brisk loop and a bathroom break" },
  { minutes: 45, price: 329, blurb: "Park time, sniff stops and a water break" },
  { minutes: 60, price: 399, blurb: "A long explore for high-energy dogs" },
];

export const CONVENIENCE_FEE = 19;

export type Plan = {
  id: string;
  name: string;
  cadence: string;
  price: number;
  walksPerMonth: number;
  perks: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "daily",
    name: "Daily",
    cadence: "One 30-minute walk every day",
    price: 5999,
    walksPerMonth: 30,
    perks: ["The same walker every day", "Skipped walks roll over for 30 days", "No convenience fee"],
  },
  {
    id: "twice",
    name: "Twice daily",
    cadence: "Morning and evening, 30 minutes each",
    price: 10999,
    walksPerMonth: 60,
    perks: [
      "Your walker, twice a day",
      "Skipped walks roll over for 30 days",
      "Free paw wash once a week",
      "Monthly health trends report",
    ],
    featured: true,
  },
];

/* ───────────────────── Neighbourhood map ─────────────────────
   A stylised Indiranagar, Bengaluru. 1 map unit = 1 metre. 1400 × 1400. */

export const MAP_SIZE = { w: 1400, h: 1400 };

export type Road = { id: string; name?: string; d: string; major?: boolean; labelAt?: Point; labelRotate?: number };

const V = (x: number, y1 = 0, y2 = 1400) => `M${x} ${y1} L${x} ${y2}`;
const H = (y: number, x1 = 0, x2 = 1400) => `M${x1} ${y} L${x2} ${y}`;

export const ROADS: Road[] = [
  { id: "cmh", name: "CMH Road", d: H(150), major: true, labelAt: { x: 1110, y: 138 } },
  { id: "h330", name: "12th Main", d: H(330), labelAt: { x: 1110, y: 320 } },
  { id: "h480", d: H(480) },
  { id: "h630", name: "7th Cross", d: H(630), labelAt: { x: 1200, y: 620 } },
  { id: "h800", d: H(800) },
  { id: "h950", name: "Double Road", d: H(950), major: true, labelAt: { x: 1110, y: 938 } },
  { id: "h1100", d: H(1100) },
  { id: "h1260", d: H(1260) },
  { id: "v200", d: V(200) },
  { id: "v340", d: V(340) },
  { id: "v480", d: V(480) },
  { id: "v700", name: "100 Feet Road", d: V(700), major: true, labelAt: { x: 688, y: 1180 }, labelRotate: -90 },
  { id: "v920", d: V(920) },
  { id: "v1060", d: V(1060) },
  { id: "v1200", d: V(1200) },
];

export const PARK = {
  name: "Defence Colony Park",
  x: 348,
  y: 488,
  w: 124,
  h: 304,
  paths: "M480 630 L410 560 L340 480 M410 560 L410 800",
};

export const LAKE = {
  name: "Ulsoor Lake edge",
  d: "M0 1010 C90 990 140 1060 120 1150 C100 1250 160 1320 120 1400 L0 1400 Z",
};

export const LANDMARKS: { id: string; label: string; at: Point }[] = [
  { id: "metro", label: "Indiranagar Metro", at: { x: 700, y: 150 } },
  { id: "vet", label: "24×7 partner vet", at: { x: 1060, y: 480 } },
];

export const HOME: Point = { x: 920, y: 700 };
export const WALKER_START: Point = { x: 1200, y: 950 };

export const APPROACH: Point[] = [WALKER_START, { x: 1200, y: 800 }, { x: 920, y: 800 }, HOME];

export const ROUTES: Record<Duration, Point[]> = {
  30: [
    HOME,
    { x: 920, y: 630 },
    { x: 700, y: 630 },
    { x: 700, y: 480 },
    { x: 700, y: 330 },
    { x: 920, y: 330 },
    { x: 1060, y: 330 },
    { x: 1060, y: 480 },
    { x: 1060, y: 630 },
    { x: 920, y: 630 },
    HOME,
  ],
  45: [
    HOME,
    { x: 920, y: 630 },
    { x: 700, y: 630 },
    { x: 480, y: 630 },
    { x: 410, y: 560 },
    { x: 340, y: 480 },
    { x: 340, y: 330 },
    { x: 700, y: 330 },
    { x: 1060, y: 330 },
    { x: 1060, y: 630 },
    { x: 920, y: 630 },
    HOME,
  ],
  60: [
    HOME,
    { x: 920, y: 800 },
    { x: 700, y: 800 },
    { x: 480, y: 800 },
    { x: 480, y: 630 },
    { x: 410, y: 560 },
    { x: 340, y: 480 },
    { x: 200, y: 480 },
    { x: 200, y: 330 },
    { x: 340, y: 330 },
    { x: 700, y: 330 },
    { x: 700, y: 150 },
    { x: 1060, y: 150 },
    { x: 1060, y: 630 },
    { x: 920, y: 630 },
    HOME,
  ],
};

/* ─────────────────────── Walk events ───────────────────────
   Fired when the walk passes a fraction of its route. A stop holds the marker in place. */

export type WalkEventKind = "pickup" | "pee" | "water" | "photo" | "poop" | "turn" | "dropoff";

export type WalkEventDef = {
  id: string;
  kind: WalkEventKind;
  at: number;
  stopSeconds: number;
  title: string;
  detail: (dog: string) => string;
};

export const WALK_EVENTS: WalkEventDef[] = [
  {
    id: "pickup",
    kind: "pickup",
    at: 0,
    stopSeconds: 60,
    title: "Picked up safely",
    detail: (dog) => `${dog} is on the double-handle lead. Harness clip checked.`,
  },
  { id: "pee", kind: "pee", at: 0.16, stopSeconds: 40, title: "Bathroom break logged", detail: () => "Pee, normal." },
  {
    id: "water",
    kind: "water",
    at: 0.36,
    stopSeconds: 120,
    title: "Hydration break",
    detail: (dog) => `${dog} drank about 150 ml from the bowl in the shade.`,
  },
  {
    id: "photo",
    kind: "photo",
    at: 0.52,
    stopSeconds: 30,
    title: "Photo shared",
    detail: (dog) => `${dog} found a very good stick.`,
  },
  {
    id: "poop",
    kind: "poop",
    at: 0.64,
    stopSeconds: 50,
    title: "Poop picked up and bagged",
    detail: () => "Firm and normal. Bag disposed of in the bin at the corner.",
  },
  { id: "turn", kind: "turn", at: 0.78, stopSeconds: 0, title: "Heading home", detail: () => "On the final stretch." },
  {
    id: "dropoff",
    kind: "dropoff",
    at: 1,
    stopSeconds: 0,
    title: "Dropped off at home",
    detail: (dog) => `Paws wiped, water bowl refilled. ${dog} is settling in.`,
  },
];

/* ─────────────────────── Messaging ─────────────────────── */

export const QUICK_REPLIES = [
  "How is the walk going?",
  "Please keep to the shade",
  "Can you send a photo?",
  "Leave the leash on the hook, thanks",
];

export const WALKER_REPLIES: Record<string, string> = {
  "How is the walk going?": "Going really well! Good energy today, and we're keeping an easy pace.",
  "Please keep to the shade": "Will do. I'm taking the tree-lined side of 12th Main.",
  "Can you send a photo?": "Sending one at the next stop.",
  "Leave the leash on the hook, thanks": "Noted. Leash goes on the hook by the door.",
};

/* ─────────────────────── Walker app ─────────────────────── */

export const WALKER_WEEK = [
  { day: "Mon", amount: 1520 },
  { day: "Tue", amount: 1780 },
  { day: "Wed", amount: 1350 },
  { day: "Thu", amount: 1940 },
  { day: "Fri", amount: 1630 },
  { day: "Sat", amount: 2010 },
  { day: "Sun", amount: 0 },
];

export type UpcomingWalk = {
  id: string;
  time: string;
  dog: string;
  breed: string;
  minutes: Duration;
  address: string;
  payout: number;
  plan: boolean;
};

export const UPCOMING_WALKS: UpcomingWalk[] = [
  { id: "u1", time: "5:30 pm", dog: "Coco", breed: "Labrador", minutes: 45, address: "7th Cross, HAL 2nd Stage", payout: 237, plan: false },
  { id: "u2", time: "6:20 pm", dog: "Bruno", breed: "Indie", minutes: 30, address: "12th Main, Indiranagar", payout: 150, plan: true },
  { id: "u3", time: "7:00 pm", dog: "Mishti", breed: "Beagle", minutes: 30, address: "Defence Colony", payout: 150, plan: true },
  { id: "u4", time: "7:40 pm", dog: "Simba", breed: "Golden Retriever", minutes: 60, address: "Double Road", payout: 287, plan: false },
];

export const ZONE_HOMES: Point[] = [
  { x: 920, y: 700 },
  { x: 760, y: 410 },
  { x: 1000, y: 880 },
  { x: 560, y: 720 },
  { x: 1130, y: 560 },
  { x: 640, y: 1000 },
  { x: 860, y: 1180 },
  { x: 430, y: 380 },
];

export const SOP_STEPS = [
  { id: "photo", label: "Pickup photo at the door", detail: "The owner sees it the moment you take it" },
  { id: "leash", label: "Leash and harness check", detail: "Double handle on, clip tested" },
  { id: "water", label: "Water bottle and bowl packed", detail: "Required for walks over 30 minutes" },
  { id: "gps", label: "GPS on, phone in the chest mount", detail: "Hands free for the leash" },
];
