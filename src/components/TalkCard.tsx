import Link from "next/link";
import type { Talk } from "@/data/mockData";
import { formatDuration, formatViewCount } from "@/data/mockData";
import TopicPill from "./TopicPill";

interface TalkCardProps {
  talk: Talk;
}

export default function TalkCard({ talk }: TalkCardProps) {
  return (
    <Link
      href={`/watch/${talk.id}`}
      className="group block flex-shrink-0 w-[280px] sm:w-auto"
    >
      <article className="bg-bg-secondary rounded-lg overflow-hidden border border-border-subtle hover:border-accent-primary/40 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-lg hover:shadow-[#1e81a0]/8">
        {/* Thumbnail */}
        <div className="relative aspect-video bg-bg-tertiary overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e81a0]/15 to-bg-tertiary flex items-center justify-center">
            <svg
              className="w-10 h-10 text-text-tertiary/40 group-hover:text-accent-primary/70 transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          {/* Duration badge */}
          <div className="absolute bottom-2 right-2 bg-black/75 backdrop-blur-sm text-text-primary text-xs px-2 py-0.5 rounded font-mono">
            {formatDuration(talk.duration)}
          </div>
          {/* Year badge */}
          <div className="absolute top-2 left-2 bg-accent-primary/90 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
            STSWE{String(talk.year).slice(2)}
          </div>
          {/* Play overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="w-12 h-12 rounded-full bg-accent-primary/90 flex items-center justify-center shadow-lg shadow-accent-primary/30">
              <svg
                className="w-6 h-6 text-white ml-0.5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="text-sm font-semibold text-text-primary line-clamp-2 leading-snug mb-1.5 group-hover:text-accent-hover transition-colors">
            {talk.title}
          </h3>
          <p className="text-xs text-text-secondary mb-2">
            {talk.speaker.name}
            <span className="text-text-tertiary"> // {talk.speaker.company}</span>
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <TopicPill topic={talk.topics[0]} />
            </div>
            <span className="text-xs text-text-tertiary flex-shrink-0 ml-2">
              {formatViewCount(talk.viewCount)}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
