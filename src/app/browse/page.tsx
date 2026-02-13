"use client";

import { useState, useMemo } from "react";
import { talks, allTopics } from "@/data/mockData";
import TalkCard from "@/components/TalkCard";
import TopicPill from "@/components/TopicPill";

type SortOption = "newest" | "popular" | "duration-short" | "duration-long";

export default function BrowsePage() {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filteredTalks = useMemo(() => {
    let result =
      selectedTopic === "All"
        ? [...talks]
        : talks.filter((t) => t.topics.includes(selectedTopic));

    switch (sortBy) {
      case "newest":
        result.sort((a, b) => b.year - a.year);
        break;
      case "popular":
        result.sort((a, b) => b.viewCount - a.viewCount);
        break;
      case "duration-short":
        result.sort((a, b) => a.duration - b.duration);
        break;
      case "duration-long":
        result.sort((a, b) => b.duration - a.duration);
        break;
    }

    return result;
  }, [selectedTopic, sortBy]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary mb-2">
          Browse Talks
        </h1>
        <p className="text-text-secondary">
          Explore talks from Streaming Tech conferences
        </p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        {/* Topic pills */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {allTopics.slice(0, 12).map((topic) => (
            <TopicPill
              key={topic}
              topic={topic}
              active={selectedTopic === topic}
              onClick={() => setSelectedTopic(topic)}
            />
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <label htmlFor="sort-select" className="text-sm text-text-secondary">
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-bg-secondary text-text-primary text-sm rounded-lg border border-border-subtle px-3 py-1.5 focus:border-accent-primary focus:outline-none"
          >
            <option value="newest">Newest</option>
            <option value="popular">Most Viewed</option>
            <option value="duration-short">Shortest</option>
            <option value="duration-long">Longest</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-text-tertiary mb-6">
        {filteredTalks.length} talk{filteredTalks.length !== 1 ? "s" : ""}
        {selectedTopic !== "All" && (
          <span>
            {" "}
            in{" "}
            <span className="text-accent-primary">{selectedTopic}</span>
          </span>
        )}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredTalks.map((talk) => (
          <div key={talk.id} className="[&>a]:w-auto [&>a>article]:h-full">
            <TalkCard talk={talk} />
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredTalks.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text-secondary text-lg mb-2">
            No talks found for this topic.
          </p>
          <button
            type="button"
            onClick={() => setSelectedTopic("All")}
            className="text-accent-primary hover:text-accent-hover transition-colors"
          >
            View all talks
          </button>
        </div>
      )}
    </div>
  );
}
