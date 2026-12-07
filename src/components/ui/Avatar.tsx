import { cn } from "@/lib/cn";

export function Avatar({
  initials,
  hue,
  size = 48,
  className,
}: {
  initials: string;
  hue: [string, string];
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("inline-grid shrink-0 place-items-center rounded-full font-semibold text-white", className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(140deg, ${hue[0]}, ${hue[1]})`,
        boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.4), 0 8px 20px -10px rgb(0 0 0 / 0.4)",
      }}
    >
      {initials}
    </span>
  );
}
