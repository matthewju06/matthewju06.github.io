import Link from "next/link";
import { education, profile } from "@/lib/content";

// Name is sized to read as the same height as the two-line major/school stack.
export function Header() {
  return (
    <header className="flex flex-col gap-3 brush-b pt-6 pb-6 sm:flex-row sm:items-baseline-last sm:justify-between">
      <Link href="/" className="pencil font-hand text-[40px] leading-none text-graphite">
        {profile.name}
      </Link>
      <div className="text-sm leading-5 text-muted sm:text-right">
        <p className="font-medium text-ink">{education.major}</p>
        <p>{education.school}</p>
      </div>
    </header>
  );
}
