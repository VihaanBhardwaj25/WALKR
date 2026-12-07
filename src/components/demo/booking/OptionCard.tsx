import { cn } from "@/lib/cn";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

/** A large radio choice used in every booking step. */
export function OptionCard({
  selected,
  onSelect,
  children,
  name,
  value,
}: {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
  name: string;
  value: string;
}) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer items-center gap-4 rounded-[20px] border p-4 transition-[background-color,border-color,box-shadow] duration-200",
        selected
          ? "border-collar bg-[color-mix(in_oklab,var(--collar)_8%,transparent)] shadow-[0_10px_30px_-18px_var(--collar)]"
          : "border-[var(--line)] bg-[var(--glass)] hover:border-[color-mix(in_oklab,var(--collar)_40%,transparent)]",
        "has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-collar",
      )}
    >
      <input type="radio" name={name} value={value} checked={selected} onChange={onSelect} className="sr-only" />
      {children}
      <span
        aria-hidden
        className={cn(
          "ml-auto grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors",
          selected ? "border-collar bg-collar text-collar-ink" : "border-[var(--line)]",
        )}
      >
        {selected && <Check className="size-3.5" strokeWidth={3.5} />}
      </span>
    </label>
  );
}
