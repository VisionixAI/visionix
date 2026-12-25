"use client";

import { useEffect, useMemo, useState } from "react";

type CellState = "OFF" | "PENDING_ON" | "ON" | "PENDING_OFF";

type Cell = {
  state: CellState;
  ticks: number;
};

const ROWS = 4;
const COLS = 4;
const PATH = [5, 6, 10, 9, 8, 4];
const HOLD_TICKS = 6;
const PENDING_TICKS = 2;

const LABELS: Record<CellState, string> = {
  OFF: "Off",
  PENDING_ON: "Pending on",
  ON: "On",
  PENDING_OFF: "Pending off",
};

const STYLES: Record<CellState, string> = {
  OFF: "border-white/10 bg-zinc-900 text-zinc-300",
  PENDING_ON: "border-amber-300/40 bg-amber-300/10 text-amber-100",
  ON: "border-emerald-300/40 bg-emerald-300/10 text-emerald-100",
  PENDING_OFF: "border-orange-300/40 bg-orange-300/10 text-orange-100",
};

function nextCell(cell: Cell, occupied: boolean): Cell {
  if (occupied) {
    if (cell.state === "OFF") return { state: "PENDING_ON", ticks: 1 };
    if (cell.state === "PENDING_OFF") return { state: "ON", ticks: 0 };
    if (cell.state === "PENDING_ON") {
      return cell.ticks >= PENDING_TICKS
        ? { state: "ON", ticks: 0 }
        : { state: "PENDING_ON", ticks: cell.ticks + 1 };
    }
    return cell;
  }

  if (cell.state === "ON") return { state: "PENDING_OFF", ticks: 1 };
  if (cell.state === "PENDING_ON") return { state: "OFF", ticks: 0 };
  if (cell.state === "PENDING_OFF") {
    return cell.ticks >= PENDING_TICKS
      ? { state: "OFF", ticks: 0 }
      : { state: "PENDING_OFF", ticks: cell.ticks + 1 };
  }
  return cell;
}

export default function GridDemo() {
  const [step, setStep] = useState(0);
  const [cells, setCells] = useState<Cell[]>(() =>
    Array.from({ length: ROWS * COLS }, () => ({ state: "OFF", ticks: 0 })),
  );

  const occupiedIndex = PATH[Math.floor(step / HOLD_TICKS) % PATH.length];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((value) => value + 1);
    }, 900);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setCells((current) =>
      current.map((cell, index) => nextCell(cell, index === occupiedIndex)),
    );
  }, [step, occupiedIndex]);

  const counts = useMemo(() => {
    return cells.reduce(
      (acc, cell) => {
        acc[cell.state] += 1;
        return acc;
      },
      { OFF: 0, PENDING_ON: 0, ON: 0, PENDING_OFF: 0 } as Record<CellState, number>,
    );
  }, [cells]);

  return (
    <div>
      <div
        className="grid grid-cols-4 gap-2"
        role="img"
        aria-label="Simulated 4 by 4 occupancy grid"
      >
        {cells.map((cell, index) => {
          const occupied = index === occupiedIndex;
          return (
            <div
              key={index}
              className={`flex aspect-square min-w-0 flex-col items-center justify-center rounded-md border px-1 text-center ${STYLES[cell.state]}`}
            >
              <span className="text-xs tracking-wide">{index + 1}</span>
              <span className="mt-1 text-[11px] leading-tight sm:text-xs">
                {LABELS[cell.state]}
              </span>
              {occupied ? (
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-zinc-100" aria-hidden />
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-300">
        <span>{counts.ON} on</span>
        <span>{counts.PENDING_ON} pending on</span>
        <span>{counts.PENDING_OFF} pending off</span>
        <span>{counts.OFF} off</span>
      </div>
    </div>
  );
}
