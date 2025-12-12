import React, { useEffect, useRef } from "react";

type LogEntry = {
  id: string;
  level: "info" | "warn" | "error";
  message: string;
  timestamp: string;
};

type LogConsoleProps = {
  entries: LogEntry[];
  onClear: () => void;
};

const levelStyles: Record<LogEntry["level"], string> = {
  info: "text-brand-light",
  warn: "text-yellow-300",
  error: "text-rose-300"
};

export function LogConsole({ entries, onClear }: LogConsoleProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [entries]);

  return (
    <section className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/70 shadow-lg">
      <header className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <h2 className="text-base font-medium text-slate-200">Event Log</h2>
        <button
          type="button"
          className="text-xs font-semibold uppercase tracking-wide text-slate-400 transition hover:text-white"
          onClick={onClear}
        >
          Clear
        </button>
      </header>
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto px-4 pb-4 pt-2 text-sm text-slate-200"
      >
        {entries.length === 0 ? (
          <p className="py-6 text-center text-slate-500">No events recorded yet.</p>
        ) : (
          <ul className="space-y-2">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="grid gap-1 rounded-md bg-slate-900/60 px-3 py-2 ring-1 ring-slate-800"
              >
                <span className="text-xs text-slate-500">{entry.timestamp}</span>
                <span className={`font-medium ${levelStyles[entry.level]}`}>
                  {entry.level.toUpperCase()}
                </span>
                <span className="text-sm text-slate-200">{entry.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
