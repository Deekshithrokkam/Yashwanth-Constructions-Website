import { cn } from "@/lib/utils";

export function BlueprintGrid({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 bg-blueprint-grid [background-size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]",
        className
      )}
      aria-hidden="true"
    />
  );
}
