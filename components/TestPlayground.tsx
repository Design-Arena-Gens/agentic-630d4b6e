import React, { FormEvent, useEffect, useState } from "react";
import { nanoid } from "../lib/nanoid";

type EventLevel = "info" | "warn" | "error";

type PlaygroundEvent = {
  id: string;
  level: EventLevel;
  message: string;
  timestamp: string;
};

type TestPlaygroundProps = {
  onEvent: (entry: PlaygroundEvent) => void;
};

const levelPresets: Record<EventLevel, string> = {
  info: "This is an informational ping to confirm baseline behavior.",
  warn: "Heads up! Something might need your attention soon.",
  error: "Critical test failure simulated. Immediate inspection required."
};

export function TestPlayground({ onEvent }: TestPlaygroundProps) {
  const [eventLevel, setEventLevel] = useState<EventLevel>("info");
  const [message, setMessage] = useState(levelPresets.info);
  const [autoPing, setAutoPing] = useState(false);
  const [intervalMs, setIntervalMs] = useState(4000);

  useEffect(() => {
    setMessage(levelPresets[eventLevel]);
  }, [eventLevel]);

  useEffect(() => {
    if (!autoPing) {
      return undefined;
    }
    const id = window.setInterval(() => triggerEvent(), intervalMs);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPing, eventLevel, message, intervalMs]);

  const triggerEvent = () => {
    onEvent({
      id: nanoid(),
      level: eventLevel,
      message,
      timestamp: new Date().toLocaleTimeString()
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    triggerEvent();
  };

  return (
    <section className="space-y-6 rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold text-white">Synthetic Event Generation</h2>
        <p className="text-sm text-slate-300">
          Generate structured events to validate logging, UI reactions, and progressive
          enhancement strategies without wiring a backend.
        </p>
      </header>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <fieldset className="space-y-3">
          <legend className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Event Level
          </legend>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(levelPresets) as EventLevel[]).map((level) => (
              <label
                key={level}
                className={`cursor-pointer rounded-lg border px-4 py-3 text-center text-sm capitalize transition focus-within:outline focus-within:outline-2 ${
                  eventLevel === level
                    ? "border-brand bg-brand/10 text-brand-light"
                    : "border-slate-700 bg-slate-800 text-slate-300 hover:border-brand/60"
                }`}
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="event-level"
                  value={level}
                  checked={eventLevel === level}
                  onChange={() => setEventLevel(level)}
                />
                {level}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Message
          </span>
          <textarea
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>

        <div className="grid gap-4 lg:grid-cols-2">
          <label className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-300">
            <span>Auto-ping every</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1000}
                step={500}
                className="w-20 rounded-md border border-slate-600 bg-slate-900 px-2 py-1 text-right text-sm"
                value={intervalMs}
                onChange={(event) => setIntervalMs(Number.parseInt(event.target.value, 10))}
              />
              <span className="text-xs uppercase text-slate-400">ms</span>
            </div>
          </label>

          <label className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-300">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border border-slate-500 bg-slate-900 text-brand focus:ring-brand"
              checked={autoPing}
              onChange={(event) => setAutoPing(event.target.checked)}
            />
            <span>Enable autopilot mode</span>
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="rounded-md bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Emit Event
          </button>
          <button
            type="button"
            className="rounded-md border border-slate-600 px-4 py-2 text-sm text-slate-300 transition hover:border-brand hover:text-white"
            onClick={() => {
              setEventLevel("info");
              setMessage(levelPresets.info);
              setAutoPing(false);
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}
