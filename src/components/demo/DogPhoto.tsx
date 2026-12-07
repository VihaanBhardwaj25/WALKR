import { cn } from "@/lib/cn";
import type { Dog } from "@/lib/data";

/** An illustrated "photo" from the walk, so the demo needs no remote images. */
export function DogPhoto({
  dog,
  variant = "stick",
  className,
}: {
  dog: Pick<Dog, "coat" | "ear" | "name">;
  variant?: "stick" | "park" | "home";
  className?: string;
}) {
  const sky =
    variant === "home" ? ["#ffe9d6", "#ffd3b5"] : variant === "park" ? ["#cfe6ff", "#eaf4ff"] : ["#bfe3ff", "#f2fbff"];
  return (
    <svg
      viewBox="0 0 240 180"
      className={cn("block", className)}
      role="img"
      aria-label={`Photo of ${dog.name} ${variant === "stick" ? "with a stick" : variant === "park" ? "in the park" : "back home"}`}
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width="240" height="180" fill={`url(#sky-${variant})`} />
      {variant === "home" ? (
        <>
          <rect y="120" width="240" height="60" fill="#e8c9a8" />
          <rect x="150" y="40" width="60" height="80" rx="4" fill="#fff6ec" stroke="#e0b994" strokeWidth="3" />
          <ellipse cx="70" cy="150" rx="22" ry="7" fill="#7cc0ff" />
        </>
      ) : (
        <>
          <circle cx="196" cy="38" r="16" fill="#fff3c4" />
          <ellipse cx="40" cy="118" rx="60" ry="34" fill="#7fc98f" />
          <ellipse cx="210" cy="122" rx="70" ry="30" fill="#6dbb80" />
          <rect y="128" width="240" height="52" fill="#8fd19e" />
          <rect x="30" y="70" width="8" height="40" fill="#8a6a4a" />
          <circle cx="34" cy="64" r="22" fill="#4fa56a" />
        </>
      )}
      {/* dog */}
      <g transform="translate(110 128)">
        <ellipse cx="0" cy="22" rx="46" ry="6" fill="rgb(0 0 0 / 0.12)" />
        <path d="M-34 -6 C-46 -18 -50 -30 -44 -36" stroke={dog.coat} strokeWidth="7" strokeLinecap="round" fill="none" />
        <rect x="-30" y="4" width="9" height="20" rx="4" fill={dog.coat} />
        <rect x="-14" y="6" width="9" height="18" rx="4" fill={dog.ear} />
        <rect x="14" y="4" width="9" height="20" rx="4" fill={dog.coat} />
        <rect x="26" y="6" width="9" height="18" rx="4" fill={dog.ear} />
        <ellipse cx="0" cy="-2" rx="40" ry="20" fill={dog.coat} />
        <circle cx="38" cy="-24" r="17" fill={dog.coat} />
        <ellipse cx="52" cy="-18" rx="11" ry="8" fill={dog.coat} />
        <ellipse cx="30" cy="-24" rx="7" ry="13" fill={dog.ear} transform="rotate(18 30 -24)" />
        <circle cx="44" cy="-28" r="2.6" fill="#1b1b1b" />
        <circle cx="61" cy="-20" r="3.4" fill="#1b1b1b" />
        <path d="M18 -12 Q30 -6 42 -12" stroke="#2563ff" strokeWidth="5" fill="none" strokeLinecap="round" />
        {variant === "stick" && (
          <path d="M40 -10 L86 -22" stroke="#8a5a2b" strokeWidth="6" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
}

/** A small round portrait for dog pickers and lists. */
export function DogFace({ dog, size = 52 }: { dog: Pick<Dog, "coat" | "ear" | "name">; size?: number }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className="shrink-0 rounded-full" aria-hidden>
      <rect width="60" height="60" fill="var(--park-soft)" />
      <ellipse cx="30" cy="60" rx="24" ry="14" fill={dog.coat} />
      <ellipse cx="17" cy="26" rx="7" ry="13" fill={dog.ear} transform="rotate(14 17 26)" />
      <ellipse cx="43" cy="26" rx="7" ry="13" fill={dog.ear} transform="rotate(-14 43 26)" />
      <circle cx="30" cy="30" r="15" fill={dog.coat} />
      <ellipse cx="30" cy="38" rx="8" ry="6" fill="#fff8ee" opacity="0.7" />
      <circle cx="24.5" cy="27" r="2.2" fill="#1b1b1b" />
      <circle cx="35.5" cy="27" r="2.2" fill="#1b1b1b" />
      <ellipse cx="30" cy="35" rx="3.4" ry="2.6" fill="#1b1b1b" />
      <path d="M20 46 Q30 50 40 46" stroke="var(--collar)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
