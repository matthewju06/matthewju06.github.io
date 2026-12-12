import type { Metadata } from "next";
import { experience, pageMetadata } from "@/lib/content";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = pageMetadata("Internships · Matthew Ju", "/internships/");

export default function InternshipsPage() {
  return (
    <>
      <PageTitle id="internships" />
      <div className="space-y-10">
        {experience.map((job) => (
          <article key={job.org}>
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="pencil font-hand text-3xl text-graphite">{job.org}</h3>
              <p className="text-sm text-muted tabular-nums">{job.date}</p>
            </div>
            <p className="mt-1 text-muted">{job.role}</p>
            <div className="mt-3 space-y-3 leading-relaxed">
              {job.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
