import { about, contactLinks, education, profile } from "@/lib/content";
import { ContactIcon } from "@/components/contact-icon";
import { PageTitle, SectionHeading, TextLink } from "@/components/ui";

export default function AboutPage() {
  return (
    <>
      <PageTitle id="about" />

      <section className="grid gap-10 sm:grid-cols-[1fr_16rem]">
        <div>
          <h2 className="pencil font-hand text-7xl leading-none text-graphite sm:text-8xl">{profile.name}</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
            <p className="text-xl leading-snug">{about.lead}</p>
            <p>{about.body}</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <TextLink link={link} icon={<ContactIcon name={link.label} />} />
              </li>
            ))}
          </ul>
        </div>
        {/* Instant-camera print */}
        <figure className="print mx-auto w-56 rotate-[2.5deg] self-start sm:mx-0 sm:-mt-14 sm:w-full">
          <div className="print-photo">
            <img
              src="/assets/Matthew_Ju_Photo.png"
              alt="Photo of Matthew Ju"
              className="aspect-[46/62] w-full object-cover object-top"
            />
          </div>
        </figure>
      </section>

      <section className="mt-14 grid gap-10 brush-t pt-8 sm:grid-cols-2">
        <div>
          <SectionHeading>Education</SectionHeading>
          <p className="font-medium">{education.school}</p>
          <p className="mt-1 text-muted">{education.degree}</p>
          <p className="mt-1 text-sm text-muted tabular-nums">
            GPA {education.gpa} · {education.date}
          </p>
        </div>
        <div>
          <SectionHeading>Campus Involvement</SectionHeading>
          <ul className="space-y-5">
            {about.campusInvolvement.map((item) => (
              <li key={item.org}>
                <p>
                  <span className="font-medium">{item.org}</span>
                  <span className="text-muted"> · {item.kind}</span>
                </p>
                <ul className="mt-1 space-y-0.5">
                  {item.roles.map((role) => (
                    <li
                      key={role.title}
                      className="flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline"
                    >
                      <span className="text-muted">{role.title}</span>
                      <span className="text-sm text-muted tabular-nums">{role.date}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10 brush-t pt-8">
        <SectionHeading>Relevant Coursework</SectionHeading>
        <div className="grid gap-10 sm:grid-cols-2">
          {education.coursework.map((group) => (
            <div key={group.group}>
              <p className="mb-3 text-sm text-muted">{group.group}</p>
              <ul className="flex flex-wrap gap-2">
                {group.courses.map((course) => (
                  <li key={course.code} className="rounded-full border border-line px-3 py-1 text-sm">
                    {course.name}
                    <span className="ml-1.5 text-muted">{course.code}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
