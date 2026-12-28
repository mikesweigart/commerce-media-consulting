"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { architecture } from "@/data/architecture";

/**
 * The Revenue Architecture as a sequence. The parts are numbered because order is the point:
 * each one is built on the one before it. Picking a stop shows what that part produces.
 * Stops before the selected one are filled, so the diagram also shows what is already in place
 * by the time you reach that part.
 */
export default function ArchitectureDiagram() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const part = architecture[selected];
  const last = architecture.length - 1;

  function choose(i: number, focus = false) {
    setSelected(i);
    if (focus) tabs.current[i]?.focus();
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next >= 0) {
      e.preventDefault();
      choose(next, true);
    }
  }

  const progress = (selected / last) * 100;

  return (
    <div>
      <div className="relative">
        {/* The line the five stops sit on. The filled part runs up to the selected stop. */}
        <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[21px] h-[2px] bg-rule">
          <div className="h-full bg-ink transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div role="tablist" aria-label="The five parts of the Revenue Architecture, in build order" className="relative grid grid-cols-5">
          {architecture.map((p, i) => {
            const isSel = i === selected;
            const done = i < selected;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`arch-tab-${p.id}`}
                aria-selected={isSel}
                aria-controls="arch-panel"
                tabIndex={isSel ? 0 : -1}
                onClick={() => choose(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group flex flex-col items-center gap-3 px-1 pb-1 text-center focus-visible:outline-none"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-2 font-heading text-lg transition-colors group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-bronze ${
                    isSel
                      ? "border-ink bg-ink text-white ring-2 ring-bronze ring-offset-[3px] ring-offset-tint"
                      : done
                        ? "border-ink bg-ink text-white"
                        : "border-ink bg-white text-ink group-hover:bg-tint"
                  }`}
                >
                  {i + 1}
                </span>
                <span
                  className={`hidden text-[0.9375rem] leading-snug sm:block ${isSel ? "font-semibold text-ink" : "text-body group-hover:text-ink"}`}
                >
                  {p.short}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="arch-panel"
        role="tabpanel"
        aria-labelledby={`arch-tab-${part.id}`}
        tabIndex={0}
        className="mt-8 border-t border-rule pt-8 focus-visible:outline-offset-8 sm:mt-10"
      >
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="t-meta">
              Part {selected + 1} of 5
            </p>
            <h3 className="t-h3 mt-1">{part.title}</h3>
            <p className="t-lede mt-4">{part.tagline}</p>
            <p className="mt-4">{part.what}</p>
            <p className="mt-4">
              <span className="font-semibold text-ink">What changes: </span>
              {part.outcome}
            </p>
          </div>
          <div>
            <h4 className="t-h4">What your team gets</h4>
            <ul className="mt-3 space-y-2">
              {part.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-bronze" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <h4 className="t-h4 mt-7">How long it takes</h4>
            <p className="mt-2">{part.cadence}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          {selected < last ? (
            <button type="button" onClick={() => choose(selected + 1, true)} className="text-link">
              Next, part {selected + 2}: {architecture[selected + 1].short}
            </button>
          ) : (
            <button type="button" onClick={() => choose(0, true)} className="text-link">
              Back to part 1
            </button>
          )}
          <Link href={`/how-we-work#${part.id}`} className="t-small inline-block py-1 underline underline-offset-4 hover:text-ink">
            Read the full detail on this part
          </Link>
        </div>
      </div>
    </div>
  );
}
