import Link from "next/link";

interface TopicPillProps {
  topic: string;
  active?: boolean;
  onClick?: () => void;
  linked?: boolean;
}

export default function TopicPill({
  topic,
  active = false,
  onClick,
  linked = false,
}: TopicPillProps) {
  const baseClasses =
    "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap";
  const activeClasses = "bg-accent-primary text-white shadow-sm shadow-accent-primary/20";
  const inactiveClasses =
    "bg-accent-subtle text-accent-primary border border-accent-primary/20 hover:border-accent-primary/40 hover:bg-accent-primary/15";

  const classes = `${baseClasses} ${active ? activeClasses : inactiveClasses}`;

  if (onClick) {
    return (
      <button type="button" className={`${classes} cursor-pointer`} onClick={onClick}>
        {topic}
      </button>
    );
  }

  if (linked) {
    return (
      <Link
        href={`/browse?topic=${encodeURIComponent(topic)}`}
        className={classes}
      >
        {topic}
      </Link>
    );
  }

  return <span className={classes}>{topic}</span>;
}
