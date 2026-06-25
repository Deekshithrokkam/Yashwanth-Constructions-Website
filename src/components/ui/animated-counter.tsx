"use client";

import { useCounter } from "@/hooks/use-counter";
import { formatNumber } from "@/lib/utils";

export function AnimatedCounter({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const { ref, value: animated } = useCounter(value);
  return (
    <span ref={ref} className={className}>
      {formatNumber(animated)}
      {suffix}
    </span>
  );
}
