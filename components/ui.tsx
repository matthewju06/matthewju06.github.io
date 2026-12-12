import { nav, type SiteLink } from "@/lib/content";

export function PageTitle({ id }: { id: (typeof nav)[number]["id"] }) {
  const index = nav.findIndex((item) => item.id === id);
  return (
    <p className="pencil mb-10 font-hand text-2xl text-muted">
      <span>{String(index + 1).padStart(2, "0")}</span>
      <span className="mx-2 opacity-50">/</span>
      <span className="text-graphite">{nav[index].label}</span>
    </p>
  );
}

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="pencil mb-3 font-hand text-2xl text-graphite">{children}</h3>;
}

export function TextLink({ link, icon }: { link: SiteLink; icon?: React.ReactNode }) {
  return (
    <a
      href={link.href}
      className="inline-flex items-center gap-1.5 text-accent transition-opacity hover:opacity-70"
      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {icon}
      {link.label}
    </a>
  );
}

// Hand-placed tilts and small nudges (x, y in px), cycled so neighbouring stickers don't
// line up in a perfect column. Nudges use top/left because `translate` drives the drop-in.
const tilts = ["-6deg", "5deg", "-3deg", "7deg", "-5deg", "3deg"];
const nudges = [
  [-3, 2],
  [4, -2],
  [-1, 4],
  [3, 1],
  [-4, -1],
  [2, 3],
];

/** A logo as a die-cut sticker (the white border is baked into the image). */
export function Sticker({
  src,
  alt,
  index = 0,
  className = "",
}: {
  src: string;
  alt: string;
  index?: number;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        rotate: tilts[index % tilts.length],
        left: nudges[index % nudges.length][0],
        top: nudges[index % nudges.length][1],
      }}
      className={`sticker relative shrink-0 object-contain ${className}`}
    />
  );
}

// Hand-drawn loops (viewBox 0 0 100 40): each overshoots where it closes, like circling a
// word in pencil. Cycled with a small tilt so neighbouring loops differ.
const loops = [
  "M8 6 C30 1 75 2 92 8 C100 12 99 30 88 35 C65 41 25 40 10 34 C1 30 0 13 10 7 C14 5 20 4 26 4",
  "M14 4 C40 0 80 3 94 10 C101 16 97 32 84 36 C60 41 22 39 8 32 C-1 26 2 10 16 6 C30 2 50 3 58 3",
  "M90 6 C70 1 28 1 10 8 C1 13 1 28 12 34 C32 40 72 41 90 33 C100 28 99 12 86 6 C80 4 74 3 68 3",
  "M20 5 C45 0 82 2 93 11 C100 18 96 31 82 35 C58 40 20 38 9 31 C2 26 3 12 12 8 C15 6 18 5 22 5",
];
const loopTilts = ["-0.8deg", "0.6deg", "-0.3deg", "1deg", "-1deg"];

/** A pencil loop drawn around its parent (which must be `relative`). Its side margin is a
 *  percentage so long items get proportionally more room for the loop's curved ends. */
export function HandCircle({ index = 0 }: { index?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      style={{ rotate: loopTilts[index % loopTilts.length] }}
      className="hand-circle pencil pointer-events-none absolute -inset-y-1 -right-[5%] -left-[5%] h-[calc(100%+0.5rem)] w-[110%] overflow-visible"
    >
      <path
        d={loops[index % loops.length]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
