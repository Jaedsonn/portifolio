"use client";

import { useSyncExternalStore } from "react";

function now(): string {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Bahia",
  }).format(new Date());
}

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 20_000);
  return () => clearInterval(id);
}

/** Current time in Salvador, useful for anyone hiring remotely. */
export function SalvadorClock() {
  const time = useSyncExternalStore(subscribe, now, () => "agora");
  return <span>{time}</span>;
}
