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
