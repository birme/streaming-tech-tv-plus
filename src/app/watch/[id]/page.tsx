"use client";

import { use, useState, useCallback } from "react";
import Link from "next/link";
import { talks, formatDuration, formatViewCount } from "@/data/mockData";
import TopicPill from "@/components/TopicPill";
import ChapterList from "@/components/ChapterList";
import TalkCard from "@/components/TalkCard";
import VideoPlayer from "@/components/VideoPlayer";

interface WatchPageProps {
  params: Promise<{ id: string }>;
}

export default function WatchPage({ params }: WatchPageProps) {
  const { id } = use(params);
  const talk = talks.find((t) => t.id === id);

  if (!talk) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-semibold text-text-primary mb-4">
          Talk not found
        </h1>
        <Link
          href="/"
          className="text-accent-primary hover:text-accent-hover transition-colors"
        >
          Back to home
        </Link>
      </div>
    );
  }

  // Related talks: same topics, different talk
  const related = talks
    .filter(
      (t) =>
        t.id !== talk.id &&
        t.topics.some((topic) => talk.topics.includes(topic))
    )
    .slice(0, 4);

  // More from same speaker
  const moreBySpeaker = talks
    .filter((t) => t.id !== talk.id && t.speaker.id === talk.speaker.id)
    .slice(0, 4);

  const [currentChapter, setCurrentChapter] = useState(0);

  const handleChapterChange = useCallback((idx: number) => {
    setCurrentChapter(idx);
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-accent-primary transition-colors mb-4"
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
        Back
      </Link>

      {/* Player + Chapters layout */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* Video Player */}
        <div className="flex-1 min-w-0">
          <VideoPlayer
            src={talk.videoUrl}
            chapters={talk.chapters}
            onChapterChange={handleChapterChange}
          />
        </div>

        {/* Chapter sidebar - desktop */}
        <div className="lg:w-72 flex-shrink-0">
          <ChapterList chapters={talk.chapters} activeChapterIndex={currentChapter} />
        </div>
      </div>

      {/* Talk info */}
      <div className="mb-10">
        {/* Event badge */}
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-accent-primary/15 text-accent-primary border border-accent-primary/20 mb-3">
          STSWE{String(talk.year).slice(2)}
        </span>

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text-primary mb-3">
          {talk.title}
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary mb-4">
          <span className="font-semibold text-accent-primary">
            {talk.speaker.name}
          </span>
          <span className="text-accent-primary/40">//</span>
          <span>{talk.event}</span>
          <span className="text-accent-primary/40">//</span>
          <span>{formatDuration(talk.duration)}</span>
          <span className="text-accent-primary/40">//</span>
          <span>{formatViewCount(talk.viewCount)}</span>
        </div>

        {/* Topic tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {talk.topics.map((topic) => (
            <TopicPill key={topic} topic={topic} linked />
          ))}
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-bg-tertiary text-text-secondary border border-border-subtle">
            {talk.level}
          </span>
        </div>

        {/* Description */}
        <p className="text-text-secondary leading-relaxed max-w-3xl">
          {talk.description}
        </p>
      </div>

      {/* Speaker card */}
      <div className="bg-bg-secondary rounded-xl border border-border-subtle p-6 mb-10 max-w-3xl hover:border-accent-primary/20 transition-colors">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-accent-subtle border-2 border-accent-primary/30 flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-bold text-accent-primary">
              {talk.speaker.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
          </div>
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              {talk.speaker.name}
            </h3>
            <p className="text-sm text-accent-primary mb-2">
              {talk.speaker.title} @ {talk.speaker.company}
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              {talk.speaker.bio}
            </p>
          </div>
        </div>
      </div>

      {/* Related talks */}
      {related.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Related Talks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((t) => (
              <div key={t.id} className="[&>a]:w-auto">
                <TalkCard talk={t} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* More from speaker */}
      {moreBySpeaker.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            More from {talk.speaker.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {moreBySpeaker.map((t) => (
              <div key={t.id} className="[&>a]:w-auto">
                <TalkCard talk={t} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
