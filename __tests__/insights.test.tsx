import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { generateInsight } from "../lib/insights";
import { LogConsole } from "../components/LogConsole";

describe("generateInsight", () => {
  it("returns consistent structure for info level", () => {
    const insight = generateInsight({
      id: "evt",
      level: "info",
      message: "System ping",
      timestamp: "12:00:00 PM"
    });

    expect(insight.title).toBe("All Systems Nominal");
    expect(insight.summary).toContain("System ping");
    expect(insight.confidence).toBeGreaterThan(0);
  });
});

describe("LogConsole", () => {
  it("renders entries", () => {
    render(
      <LogConsole
        entries={[
          { id: "1", level: "info", message: "First event", timestamp: "10:00 AM" }
        ]}
        onClear={() => {}}
      />
    );

    expect(screen.getByText("First event")).toBeInTheDocument();
  });
});
