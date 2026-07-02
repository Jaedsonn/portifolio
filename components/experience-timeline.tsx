"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Experience } from "@/lib/constants";

function Entry({ item }: { item: Experience }) {
  return (
    <li className="relative border-l border-foreground/15 pb-8 pl-6 last:pb-0">
      {/* Timeline node */}
      <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-foreground/30" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="font-medium">{item.role}</h3>
        <span className="text-sm text-foreground/50">{item.period}</span>
      </div>
      <p className="text-sm text-foreground/70">{item.company}</p>
      <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-foreground/70 marker:text-foreground/30">
        {item.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      {item.stack && item.stack.length > 0 && (
        <p className="mt-2 text-xs text-foreground/50">{item.stack.join(" · ")}</p>
      )}
    </li>
  );
}

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  const [showCollapsed, setShowCollapsed] = useState(false);

  const primary = items.filter((i) => !i.collapsed);
  const collapsed = items.filter((i) => i.collapsed);

  return (
    <div>
      <ol>
        {primary.map((item) => (
          <Entry key={`${item.company}-${item.role}`} item={item} />
        ))}
        {showCollapsed &&
          collapsed.map((item) => (
            <Entry key={`${item.company}-${item.role}`} item={item} />
          ))}
      </ol>
      {collapsed.length > 0 && !showCollapsed && (
        <button
          type="button"
          onClick={() => setShowCollapsed(true)}
          className="mt-2 inline-flex items-center gap-1 pl-6 text-sm text-foreground/60 hover:text-foreground"
        >
          <ChevronDown className="h-4 w-4" />
          Mostrar experiência anterior
        </button>
      )}
    </div>
  );
}
