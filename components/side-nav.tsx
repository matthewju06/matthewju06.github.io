"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";

type IconName = (typeof nav)[number]["id"];

const paths: Record<IconName, React.ReactNode> = {
  about: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  internships: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  projects: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="m10 12-2 2 2 2M14 12l2 2-2 2" />
    </>
  ),
  skills: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
};

function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}

// Each page is a sticky-note flag in its own colour, with a slight tilt so they look hand-placed.
const tabs: Record<IconName, { color: string; tilt: string }> = {
  about: { color: "#f3e3a0", tilt: "-0.8deg" },
  internships: { color: "#f0c6bf", tilt: "0.6deg" },
  projects: { color: "#c6d9e6", tilt: "-0.4deg" },
  skills: { color: "#cfe1c0", tilt: "0.9deg" },
};

const labelClass =
  "pencil whitespace-nowrap font-hand text-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-has-focus-visible:opacity-100";

export function SideNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      {/* Desktop: sticky-note flags stuck to the left edge; they slide out on hover */}
      <nav
        aria-label="Main"
        className="group fixed top-1/2 left-0 z-50 hidden -translate-y-1/2 flex-col gap-2.5 sm:flex"
      >
        {nav.map((item) => {
          const active = isActive(item.href);
          const tab = tabs[item.id];
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              style={{ "--tab": tab.color, rotate: tab.tilt } as React.CSSProperties}
              className={`sticky-tab flex h-11 items-center gap-3 rounded-r-md pr-3 pl-4 text-graphite transition-[width] duration-200 ease-out group-hover:w-40 group-has-focus-visible:w-40 ${
                active ? "w-16 group-hover:w-44 group-has-focus-visible:w-44" : "w-13"
              }`}
            >
              <Icon name={item.id} />
              <span className={labelClass}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile: flags along the bottom edge */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-50 flex items-end justify-center gap-3 sm:hidden"
      >
        {nav.map((item) => {
          const active = isActive(item.href);
          const tab = tabs[item.id];
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              style={{ "--tab": tab.color, rotate: tab.tilt } as React.CSSProperties}
              className={`sticky-tab sticky-tab-bottom flex w-16 items-start justify-center rounded-t-md pt-3 text-graphite transition-[height] duration-200 ${
                active ? "h-16" : "h-12"
              }`}
            >
              <Icon name={item.id} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
