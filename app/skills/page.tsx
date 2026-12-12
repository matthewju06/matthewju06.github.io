import type { Metadata } from "next";
import { skills, pageMetadata } from "@/lib/content";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = pageMetadata("Skills · Matthew Ju", "/skills/");

export default function SkillsPage() {
  return (
    <>
      <PageTitle id="skills" />
      <dl className="brush-b">
        {skills.map((group) => (
          <div key={group.label} className="brush-t grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="font-medium">{group.label}</dt>
            <dd className="text-muted">{group.items}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
