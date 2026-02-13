export interface Speaker {
  id: string;
  name: string;
  title: string;
  company: string;
  bio: string;
  avatarUrl: string;
}

export interface Chapter {
  id: string;
  title: string;
  timestamp: number; // seconds
}

export interface Talk {
  id: string;
  title: string;
  description: string;
  speaker: Speaker;
  duration: number; // seconds
  topics: string[];
  event: string;
  year: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  thumbnailUrl: string;
  videoUrl: string;
  chapters: Chapter[];
  viewCount: number;
}

// Example HLS stream used for all talks in this POC
const DEMO_VIDEO_URL =
  "https://lab.cdn.eyevinn.technology/osc/osc-reel/a4e1156e-f872-455f-9f1f-be73b5effba8/index.m3u8";

export const speakers: Speaker[] = [
  {
    id: "s1",
    name: "Anna Eriksson",
    title: "Principal Engineer",
    company: "Eyevinn Technology",
    bio: "Anna is a principal engineer specializing in low-latency video streaming. She has contributed to open-source projects around HLS and DASH delivery and frequently speaks at streaming conferences across Europe.",
    avatarUrl: "",
  },
  {
    id: "s2",
    name: "Marcus Chen",
    title: "Head of Video Infrastructure",
    company: "StreamCorp",
    bio: "Marcus leads the video infrastructure team at StreamCorp, building systems that serve millions of concurrent viewers. His expertise spans ABR algorithms, CDN architecture, and real-time encoding pipelines.",
    avatarUrl: "",
  },
  {
    id: "s3",
    name: "Sofia Lindqvist",
    title: "Senior Developer Advocate",
    company: "CDN Networks",
    bio: "Sofia bridges the gap between complex CDN technologies and the developer community. She has authored multiple whitepapers on edge computing for video delivery.",
    avatarUrl: "",
  },
  {
    id: "s4",
    name: "Erik Johansson",
    title: "CTO",
    company: "LiveTech AB",
    bio: "Erik is the CTO of LiveTech, a startup focused on ultra-low-latency live streaming solutions using WebRTC and WHIP/WHEP protocols.",
    avatarUrl: "",
  },
  {
    id: "s5",
    name: "Priya Sharma",
    title: "Staff Engineer",
    company: "MediaFlow",
    bio: "Priya is a staff engineer working on next-generation codec implementations including AV1 and VVC. She contributes to FFmpeg and SVT-AV1.",
    avatarUrl: "",
  },
  {
    id: "s6",
    name: "Lars Bergman",
    title: "VP of Engineering",
    company: "Nordic Stream",
    bio: "Lars oversees engineering at Nordic Stream and is passionate about building accessible, high-quality streaming experiences for all users.",
    avatarUrl: "",
  },
];

export const talks: Talk[] = [
  {
    id: "t1",
    title: "Building Sub-Second Latency Pipelines with WHIP and WHEP",
    description:
      "Dive deep into the WHIP and WHEP protocols that are revolutionizing real-time video delivery. We will walk through building a complete sub-second latency pipeline from ingest to playback, covering signaling, ICE negotiation, and scaling challenges.",
    speaker: speakers[3],
    duration: 2700,
    topics: ["Low Latency", "WebRTC", "Live Streaming"],
    event: "Streaming Tech 2025",
    year: 2025,
    level: "Advanced",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 3420,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "Why Sub-Second Matters", timestamp: 180 },
      { id: "c3", title: "WHIP Protocol Deep Dive", timestamp: 480 },
      { id: "c4", title: "WHEP for Playback", timestamp: 900 },
      { id: "c5", title: "Scaling WebRTC", timestamp: 1500 },
      { id: "c6", title: "Live Demo", timestamp: 1980 },
      { id: "c7", title: "Q&A", timestamp: 2400 },
    ],
  },
  {
    id: "t2",
    title: "AV1 in Production: Lessons from Encoding 10,000 Hours of Content",
    description:
      "After encoding over 10,000 hours of content with AV1, we have learned what works, what doesn't, and where the codec truly shines. This talk covers our real-world encoding pipeline, quality metrics, and the cost savings that made the business case.",
    speaker: speakers[4],
    duration: 2280,
    topics: ["Encoding", "AV1", "CDN"],
    event: "Streaming Tech 2025",
    year: 2025,
    level: "Intermediate",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 2890,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "Why AV1?", timestamp: 120 },
      { id: "c3", title: "Our Encoding Pipeline", timestamp: 420 },
      { id: "c4", title: "Quality Metrics & Analysis", timestamp: 900 },
      { id: "c5", title: "Cost Savings Breakdown", timestamp: 1440 },
      { id: "c6", title: "Lessons Learned", timestamp: 1800 },
      { id: "c7", title: "Q&A", timestamp: 2100 },
    ],
  },
  {
    id: "t3",
    title: "The Future of ABR: Per-Title, Per-Shot, and Beyond",
    description:
      "Adaptive bitrate streaming has evolved far beyond fixed encoding ladders. Explore per-title encoding, per-shot optimization, and the emerging ML-driven approaches that promise even better quality at lower bitrates.",
    speaker: speakers[1],
    duration: 1980,
    topics: ["ABR", "Encoding", "AI/ML"],
    event: "Streaming Tech 2025",
    year: 2025,
    level: "Intermediate",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 1950,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "ABR Fundamentals Recap", timestamp: 150 },
      { id: "c3", title: "Per-Title Encoding", timestamp: 480 },
      { id: "c4", title: "Per-Shot Optimization", timestamp: 900 },
      { id: "c5", title: "ML-Driven Approaches", timestamp: 1320 },
      { id: "c6", title: "What Comes Next", timestamp: 1680 },
      { id: "c7", title: "Q&A", timestamp: 1860 },
    ],
  },
  {
    id: "t4",
    title: "Edge Computing for Live Video: CDN Architecture in 2025",
    description:
      "Learn how modern CDN architectures leverage edge computing to reduce latency and improve quality for live video delivery. We cover PoP design, cache strategies, and the role of serverless functions at the edge.",
    speaker: speakers[2],
    duration: 2520,
    topics: ["CDN", "Edge Computing", "Live Streaming"],
    event: "Streaming Tech 2025",
    year: 2025,
    level: "Intermediate",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 2340,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "CDN Evolution", timestamp: 180 },
      { id: "c3", title: "Edge PoP Architecture", timestamp: 600 },
      { id: "c4", title: "Cache Strategies for Live", timestamp: 1080 },
      { id: "c5", title: "Serverless at the Edge", timestamp: 1620 },
      { id: "c6", title: "Case Study", timestamp: 2100 },
      { id: "c7", title: "Q&A", timestamp: 2340 },
    ],
  },
  {
    id: "t5",
    title: "HLS vs DASH in 2025: A Practical Comparison",
    description:
      "The debate between HLS and DASH continues. This talk provides a practical, data-driven comparison of both protocols in 2025, including LL-HLS vs LL-DASH, fMP4 convergence, and when to use which.",
    speaker: speakers[0],
    duration: 1800,
    topics: ["HLS", "DASH", "ABR"],
    event: "Streaming Tech 2025",
    year: 2025,
    level: "Beginner",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 4210,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "State of HLS in 2025", timestamp: 120 },
      { id: "c3", title: "State of DASH in 2025", timestamp: 480 },
      { id: "c4", title: "LL-HLS vs LL-DASH", timestamp: 840 },
      { id: "c5", title: "fMP4 Convergence", timestamp: 1200 },
      { id: "c6", title: "Decision Framework", timestamp: 1440 },
      { id: "c7", title: "Q&A", timestamp: 1680 },
    ],
  },
  {
    id: "t6",
    title: "Accessibility in Streaming: Beyond Subtitles",
    description:
      "Accessibility in video streaming goes far beyond adding subtitles. Explore audio descriptions, sign language tracks, accessible player controls, and how to build an inclusive streaming experience from the ground up.",
    speaker: speakers[5],
    duration: 2100,
    topics: ["Accessibility", "UX", "Player"],
    event: "Streaming Tech 2025",
    year: 2025,
    level: "Beginner",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 1780,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "The Accessibility Landscape", timestamp: 180 },
      { id: "c3", title: "Beyond Subtitles", timestamp: 540 },
      { id: "c4", title: "Audio Descriptions", timestamp: 900 },
      { id: "c5", title: "Accessible Player Design", timestamp: 1320 },
      { id: "c6", title: "Testing & Compliance", timestamp: 1740 },
      { id: "c7", title: "Q&A", timestamp: 1980 },
    ],
  },
  {
    id: "t7",
    title: "Open Source Video Tooling: From FFmpeg to Packager",
    description:
      "A comprehensive tour of the open-source video tooling ecosystem. From FFmpeg for transcoding to Shaka Packager for packaging, learn how to build a complete video pipeline without vendor lock-in.",
    speaker: speakers[0],
    duration: 2400,
    topics: ["Open Source", "Encoding", "Packaging"],
    event: "Streaming Tech 2024",
    year: 2024,
    level: "Beginner",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 5100,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "The OSS Video Landscape", timestamp: 180 },
      { id: "c3", title: "FFmpeg Deep Dive", timestamp: 600 },
      { id: "c4", title: "SVT Encore for Transcoding", timestamp: 1080 },
      { id: "c5", title: "Shaka Packager", timestamp: 1560 },
      { id: "c6", title: "Building the Pipeline", timestamp: 1920 },
      { id: "c7", title: "Q&A", timestamp: 2220 },
    ],
  },
  {
    id: "t8",
    title: "Scaling Live Events to 1 Million Concurrent Viewers",
    description:
      "When your live event goes viral, your infrastructure needs to keep up. This talk shares battle-tested strategies for scaling live video delivery to handle massive concurrent audiences without degradation.",
    speaker: speakers[1],
    duration: 2700,
    topics: ["Live Streaming", "CDN", "Scaling"],
    event: "Streaming Tech 2024",
    year: 2024,
    level: "Advanced",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 3650,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "The Scaling Challenge", timestamp: 240 },
      { id: "c3", title: "Architecture Overview", timestamp: 600 },
      { id: "c4", title: "CDN Layer Strategy", timestamp: 1020 },
      { id: "c5", title: "Origin Shielding", timestamp: 1500 },
      { id: "c6", title: "Monitoring & Failover", timestamp: 2040 },
      { id: "c7", title: "Q&A", timestamp: 2460 },
    ],
  },
  {
    id: "t9",
    title: "DRM in the Modern Era: Widevine, FairPlay, and PlayReady",
    description:
      "An overview of the DRM landscape in 2024, covering the three major DRM systems, multi-DRM strategies, Common Encryption (CENC), and the practical challenges of implementing content protection at scale.",
    speaker: speakers[2],
    duration: 2040,
    topics: ["DRM", "Security", "Packaging"],
    event: "Streaming Tech 2024",
    year: 2024,
    level: "Intermediate",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 2100,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "DRM Fundamentals", timestamp: 180 },
      { id: "c3", title: "Widevine, FairPlay, PlayReady", timestamp: 540 },
      { id: "c4", title: "Common Encryption (CENC)", timestamp: 960 },
      { id: "c5", title: "Multi-DRM Strategy", timestamp: 1380 },
      { id: "c6", title: "Practical Challenges", timestamp: 1740 },
      { id: "c7", title: "Q&A", timestamp: 1920 },
    ],
  },
  {
    id: "t10",
    title: "CMAF: The Container Format Unifying HLS and DASH",
    description:
      "CMAF (Common Media Application Format) promises to unify HLS and DASH under a single set of media segments. Learn about CMAF adoption, chunked transfer encoding for low latency, and real-world implementation details.",
    speaker: speakers[3],
    duration: 1680,
    topics: ["CMAF", "HLS", "DASH"],
    event: "Streaming Tech 2024",
    year: 2024,
    level: "Intermediate",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 2670,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "What is CMAF?", timestamp: 120 },
      { id: "c3", title: "Unifying HLS and DASH", timestamp: 420 },
      { id: "c4", title: "Chunked Transfer for Low Latency", timestamp: 840 },
      { id: "c5", title: "Implementation Guide", timestamp: 1200 },
      { id: "c6", title: "Q&A", timestamp: 1560 },
    ],
  },
  {
    id: "t11",
    title: "Machine Learning for Video Quality Assessment",
    description:
      "Traditional metrics like PSNR and SSIM do not always correlate with perceived quality. Explore how ML-based models like VMAF and newer approaches are changing how we measure and optimize video quality.",
    speaker: speakers[4],
    duration: 1920,
    topics: ["AI/ML", "Encoding", "Quality"],
    event: "Streaming Tech 2024",
    year: 2024,
    level: "Advanced",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 1430,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "Traditional Quality Metrics", timestamp: 180 },
      { id: "c3", title: "VMAF and Beyond", timestamp: 540 },
      { id: "c4", title: "ML-Based Approaches", timestamp: 960 },
      { id: "c5", title: "Practical Integration", timestamp: 1380 },
      { id: "c6", title: "Q&A", timestamp: 1740 },
    ],
  },
  {
    id: "t12",
    title: "Building a VOD Pipeline with Open Source Cloud",
    description:
      "A hands-on walkthrough of building a complete VOD pipeline using Eyevinn Open Source Cloud. From ingest to transcoding with SVT Encore to packaging and delivery, all without vendor lock-in.",
    speaker: speakers[0],
    duration: 3060,
    topics: ["Open Source", "VOD", "Encoding"],
    event: "Streaming Tech 2025",
    year: 2025,
    level: "Beginner",
    thumbnailUrl: "",
    videoUrl: DEMO_VIDEO_URL,
    viewCount: 1890,
    chapters: [
      { id: "c1", title: "Introduction", timestamp: 0 },
      { id: "c2", title: "OSC Platform Overview", timestamp: 240 },
      { id: "c3", title: "Setting Up Storage", timestamp: 600 },
      { id: "c4", title: "SVT Encore Transcoding", timestamp: 1020 },
      { id: "c5", title: "Packaging with Shaka", timestamp: 1620 },
      { id: "c6", title: "Delivery & Playback", timestamp: 2160 },
      { id: "c7", title: "Full Demo", timestamp: 2580 },
      { id: "c8", title: "Q&A", timestamp: 2880 },
    ],
  },
];

export const allTopics = [
  "All",
  "Low Latency",
  "WebRTC",
  "Live Streaming",
  "Encoding",
  "AV1",
  "CDN",
  "Edge Computing",
  "HLS",
  "DASH",
  "ABR",
  "AI/ML",
  "Accessibility",
  "Open Source",
  "DRM",
  "CMAF",
  "VOD",
  "Packaging",
  "Scaling",
  "Player",
  "UX",
  "Security",
  "Quality",
];

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remainMins = mins % 60;
    return `${hrs}h ${remainMins}m`;
  }
  return `${mins} min`;
}

export function formatTimestamp(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function formatViewCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K views`;
  }
  return `${count} views`;
}
