import Link from "next/link";
import type { Talk } from "@/data/mockData";
import { formatDuration } from "@/data/mockData";
import TopicPill from "./TopicPill";

interface HeroBannerProps {
  talk: Talk;
}

export default function HeroBanner({ talk }: HeroBannerProps) {
  return (
    <section className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] overflow-hidden">
      {/* Background — Streaming Tech teal gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e81a0]/12 via-bg-primary to-bg-secondary" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/70 to-transparent" />

      {/* Decorative teal glow */}
      <div className="absolute top-10 right-[20%] w-80 h-80 rounded-full bg-[#1e81a0]/6 blur-[100px]" />
      <div className="absolute -bottom-20 left-[10%] w-96 h-96 rounded-full bg-[#1e81a0]/4 blur-[120px]" />

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,129,160,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(30,129,160,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10 sm:pb-14">
        {/* Event badge */}
        <div className="mb-5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
            Featured Talk
          </span>
        </div>

        <div className="max-w-2xl">
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-tight mb-3">
            {talk.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary mb-5">
            <span className="font-medium text-text-primary">{talk.speaker.name}</span>
            <span className="text-accent-primary/50">//</span>
            <span>{formatDuration(talk.duration)}</span>
            <span className="text-accent-primary/50">//</span>
            <span>{talk.event}</span>
          </div>

          {/* Topic pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {talk.topics.map((topic) => (
              <TopicPill key={topic} topic={topic} />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href={`/watch/${talk.id}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent-primary hover:bg-accent-hover text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-accent-primary/20 hover:shadow-accent-primary/30"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Now
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-5 py-3 bg-bg-tertiary/80 hover:bg-bg-hover text-text-primary font-medium rounded-lg border border-border-subtle hover:border-accent-primary/30 transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              My List
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
