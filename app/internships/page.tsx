import type { Metadata } from "next";
import { experience, pageMetadata } from "@/lib/content";
import { PageTitle, Sticker } from "@/components/ui";

export const metadata: Metadata = pageMetadata("Internships · Matthew Ju", "/internships/");

export default function InternshipsPage() {
  return (
    <>
      <PageTitle id="internships" />
      <div className="space-y-10">
        {experience.map((job, i) => (
          <article key={job.org} className="flex items-start gap-5">
            <Sticker src={job.logo} alt={`${job.org} logo`} index={i * 2} className="mt-1 h-14 w-14" />
            <div className="flex-1">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="pencil font-hand text-3xl text-graphite">{job.org}</h3>
                <p className="text-sm text-muted tabular-nums">{job.date}</p>
              </div>
              <div className="mt-1 flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline">
                <p className="text-muted">{job.role}</p>
                <p className="text-sm text-muted">{job.location}</p>
              </div>
              <div className="mt-3 space-y-3 leading-relaxed">
                {job.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
