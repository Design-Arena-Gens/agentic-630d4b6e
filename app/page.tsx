"use client";

import React, { useEffect, useState } from "react";
import type { EventLevel } from "../types";
import { LogConsole } from "../components/LogConsole";
import { TestPlayground } from "../components/TestPlayground";
import { generateInsight } from "../lib/insights";
import type { InsightRecord } from "../lib/insights";

type PlaygroundEvent = {
  id: string;
  level: EventLevel;
  message: string;
  timestamp: string;
};

export default function Page() {
  const [entries, setEntries] = useState<PlaygroundEvent[]>([]);
  const [insights, setInsights] = useState<InsightRecord[]>([]);

  useEffect(() => {
    if (entries.length === 0) {
      setInsights([]);
      return;
    }

    const latest = entries[entries.length - 1];
    setInsights((previous) => [...previous.slice(-4), generateInsight(latest)]);
  }, [entries]);

  return (
    <>
      <TestPlayground
        onEvent={(entry) => {
          setEntries((previous) => [...previous, entry].slice(-60));
        }}
      />
      <div className="space-y-6">
        <LogConsole
          entries={entries}
          onClear={() => {
            setEntries([]);
            setInsights([]);
          }}
        />
        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
          <header className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Insight Stream</h2>
            <span className="text-xs uppercase tracking-wide text-slate-400">
              AI-lite heuristics
            </span>
          </header>
          <ul className="space-y-3 text-sm text-slate-200">
            {insights.length === 0 ? (
              <li className="rounded-lg border border-dashed border-slate-700 bg-slate-950/75 px-4 py-6 text-center text-slate-500">
                Trigger events to surface contextual insights and suggested next actions.
              </li>
            ) : (
              insights.map((insight) => (
                <li
                  key={insight.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 px-4 py-3"
                >
                  <p className="font-medium text-brand-light">{insight.title}</p>
                  <p className="text-slate-300">{insight.summary}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Confidence: {Math.round(insight.confidence * 100)}%
                  </p>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </>
  );
}
