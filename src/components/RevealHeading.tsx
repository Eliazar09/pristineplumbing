import { useIntersection } from "../hooks/useIntersection";

interface RevealHeadingProps {
  text: string;
  tag?: "h1" | "h2" | "h3";
  className?: string;
  style?: React.CSSProperties;
  staggerMs?: number;
  delay?: number;
}

export default function RevealHeading({
  text,
  tag: Tag = "h2",
  className = "",
  style,
  staggerMs = 80,
  delay = 0,
}: RevealHeadingProps) {
  const { ref, isVisible } = useIntersection<HTMLHeadingElement>(0.1);
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className} style={style} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="word-mask" aria-hidden="true">
          <span
            className="word-inner"
            style={{
              animationDelay: isVisible ? `${delay + i * staggerMs}ms` : "0ms",
              animationPlayState: isVisible ? "running" : "paused",
              opacity: isVisible ? undefined : 0,
            }}
          >
            {word}
          </span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </Tag>
  );
}
