"use client";

import { useRef } from "react";
import type { Talk } from "@/data/mockData";
import TalkCard from "./TalkCard";

interface ContentRowProps {
  title: string;
  talks: Talk[];
}

export default function ContentRow({ title, talks }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  // Parse title for STSWE prefix styling
  const hasEventPrefix = title.includes("//");
  const [prefix, rest] = hasEventPrefix ? title.split("//").map((s) => s.trim()) : ["", title];

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg sm:text-xl font-semibold text-text-primary flex items-center gap-2">
          {hasEventPrefix && (
            <>
              <span className="text-accent-primary font-bold text-sm uppercase tracking-wider">{prefix}</span>
              <span className="text-accent-primary/40">//</span>
            </>
          )}
          <span>{rest}</span>
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="p-1.5 rounded-full bg-bg-tertiary hover:bg-accent-subtle text-text-secondary hover:text-accent-primary transition-all duration-200 border border-border-subtle hover:border-accent-primary/30"
            aria-label={`Scroll ${title} left`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="p-1.5 rounded-full bg-bg-tertiary hover:bg-accent-subtle text-text-secondary hover:text-accent-primary transition-all duration-200 border border-border-subtle hover:border-accent-primary/30"
            aria-label={`Scroll ${title} right`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-8 pb-2"
        role="list"
      >
        {talks.map((talk) => (
          <div key={talk.id} role="listitem">
            <TalkCard talk={talk} />
          </div>
        ))}
      </div>
    </section>
  );
}
