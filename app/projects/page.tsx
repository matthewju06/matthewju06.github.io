import type { Metadata } from "next";
import { projects, pageMetadata } from "@/lib/content";
import { ContactIcon } from "@/components/contact-icon";
import { PageTitle, TextLink } from "@/components/ui";

export const metadata: Metadata = pageMetadata("Projects · Matthew Ju", "/projects/");

export default function ProjectsPage() {
  return (
    <>
      <PageTitle id="projects" />
      <div>
        {projects.map((project, i) => (
          <article key={project.name} id={project.id} className={i === 0 ? "pb-8" : "brush-t py-8"}>
            <h3 className="pencil font-hand text-3xl text-graphite">{project.name}</h3>
            <p className="mt-1 text-sm text-muted">{project.stack}</p>
            <div className="mt-3 space-y-3 leading-relaxed">
              {project.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {project.links.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <TextLink link={link} icon={<ContactIcon name={link.label} />} />
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </>
  );
}
