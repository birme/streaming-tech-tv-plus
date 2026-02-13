"use client";

import { useState } from "react";
import type { Chapter } from "@/data/mockData";
import { formatTimestamp } from "@/data/mockData";

interface ChapterListProps {
  chapters: Chapter[];
  activeChapterIndex?: number;
  onChapterClick?: (timestamp: number) => void;
}

export default function ChapterList({
  chapters,
  activeChapterIndex = 0,
  onChapterClick,
}: ChapterListProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className="bg-bg-secondary rounded-lg border border-border-subtle overflow-hidden">
      {/* Header */}
      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-bg-hover transition-colors"
        aria-expanded={!collapsed}
      >
        <h3 className="text-sm font-semibold text-text-primary">
          Chapters ({chapters.length})
        </h3>
        <svg
          className={`w-4 h-4 text-text-tertiary transition-transform ${
            collapsed ? "" : "rotate-180"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Chapter list */}
      {!collapsed && (
        <ol className="divide-y divide-border-subtle max-h-[400px] overflow-y-auto">
          {chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onChapterClick?.(chapter.timestamp)}
                className={`w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-bg-hover transition-colors ${
                  index === activeChapterIndex ? "bg-accent-subtle/50 border-l-2 border-accent-primary" : ""
                }`}
              >
                <span
                  className={`text-xs font-mono mt-0.5 flex-shrink-0 ${
                    index === activeChapterIndex
                      ? "text-accent-primary"
                      : "text-text-tertiary"
                  }`}
                >
                  {formatTimestamp(chapter.timestamp)}
                </span>
                <span
                  className={`text-sm ${
                    index === activeChapterIndex
                      ? "text-accent-primary font-medium"
                      : "text-text-secondary"
                  }`}
                >
                  {chapter.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}
