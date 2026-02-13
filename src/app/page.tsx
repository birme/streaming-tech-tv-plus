import { talks } from "@/data/mockData";
import HeroBanner from "@/components/HeroBanner";
import ContentRow from "@/components/ContentRow";

export default function HomePage() {
  // Featured talk: most viewed
  const featured = talks.reduce((best, talk) =>
    talk.viewCount > best.viewCount ? talk : best
  );

  // Group talks by category for content rows
  const streamingTech2025 = talks.filter((t) => t.year === 2025);
  const streamingTech2024 = talks.filter((t) => t.year === 2024);
  const lowLatencyTalks = talks.filter((t) =>
    t.topics.some((topic) =>
      ["Low Latency", "WebRTC", "Live Streaming"].includes(topic)
    )
  );
  const encodingTalks = talks.filter((t) =>
    t.topics.some((topic) =>
      ["Encoding", "AV1", "ABR", "CMAF"].includes(topic)
    )
  );
  const popularTalks = [...talks].sort((a, b) => b.viewCount - a.viewCount);

  return (
    <div>
      <HeroBanner talk={featured} />

      <div className="max-w-[1440px] mx-auto pt-8 pb-12 space-y-2">
        <ContentRow title="Most Popular" talks={popularTalks.slice(0, 8)} />
        <ContentRow
          title="STSWE25 // New from Streaming Tech 2025"
          talks={streamingTech2025}
        />
        <ContentRow
          title="Low Latency & Live Streaming"
          talks={lowLatencyTalks}
        />
        <ContentRow
          title="Encoding & Packaging"
          talks={encodingTalks}
        />
        <ContentRow
          title="STSWE24 // From Streaming Tech 2024"
          talks={streamingTech2024}
        />
      </div>
    </div>
  );
}
