import type { ReactNode } from "react";

interface PanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Panel({ title, children, className = "" }: PanelProps) {
  return (
    <section
      className={`panel-brackets border border-zinc-800 bg-black/80 p-4 ${className}`}
    >
      {title && (
        <header className="mb-3 flex items-center gap-2 border-b border-zinc-800 pb-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
            {title}
          </h2>
        </header>
      )}
      {children}
    </section>
  );
}
