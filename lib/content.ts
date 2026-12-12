import type { Metadata } from "next";

export const siteUrl = "https://matthewju.com";
export const siteDescription =
  "CS & Statistics student at UIUC building reliable full-stack apps, data pipelines, and AI-powered tools.";

// Link-preview image (public/og.png): name, major, school, tagline, and the instant-print photo.
const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Matthew Ju, Computer Science & Statistics at UIUC",
};

// Metadata for a page: its own title in the tab and in link previews, plus the shared
// description and preview image.
export function pageMetadata(title: string, path: string): Metadata {
  return {
    title,
    description: siteDescription,
    openGraph: {
      title,
      description: siteDescription,
      url: path,
      siteName: "Matthew Ju",
      type: "website",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description: siteDescription, images: [ogImage] },
  };
}

export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const profile = {
  name: "Matthew Ju",
  role: ["CS & Stats @ UIUC", "Expected May 2028"],
  focus: "Backend systems & data",
  links: [
    { label: "GitHub", href: "https://github.com/matthewju06", external: true },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/matthew-ju/",
      external: true,
    },
    { label: "Email", href: "mailto:matthewju06@gmail.com" },
    {
      label: "Resume",
      href: "/assets/Matthew_Ju_Resume_2026.pdf",
      external: true,
    },
  ] satisfies SiteLink[],
};

export const nav = [
  { id: "about", label: "About", href: "/" },
  { id: "internships", label: "Internships", href: "/internships/" },
  { id: "projects", label: "Projects", href: "/projects/" },
  { id: "skills", label: "Skills", href: "/skills/" },
] as const;

export const contactLinks = profile.links.filter((link) => link.label !== "Resume");

export const about = {
  lead: "Computer Science & Statistics student at UIUC.",
  campusInvolvement: [
    {
      org: "CUBE Consulting",
      logo: "/assets/logos/cube.png",
      kind: "Engineering Consulting",
      roles: [{ title: "Technical Consultant", date: "Jan 2025 – Dec 2025" }],
    },
    {
      org: "Ascend UIUC",
      logo: "/assets/logos/ascend.png",
      kind: "Professional and Business",
      roles: [
        { title: "Member", date: "Aug 2025 – Present" },
        { title: "Fam Head", date: "Jan 2026 – May 2026" },
      ],
    },
    {
      org: "Psi Eta Mu",
      logo: "/assets/logos/psi-eta-mu.png",
      kind: "Information Sciences Fraternity",
      roles: [{ title: "Member", date: "Aug 2026 – Present" }],
    },
  ],
  body: "I build full-stack applications and data pipelines, with a focus on making them reliable and secure. Lately I've been building with AI, focusing on the engineering that makes model output trustworthy.",
};

export const education = {
  school: "University of Illinois Urbana-Champaign",
  logo: "/assets/logos/uiuc.png",
  major: "Computer Science & Statistics",
  date: "Expected May 2028",
  degree: "B.S. in Computer Science & Statistics",
  gpa: "3.77/4.00",
  coursework: [
    {
      group: "Computer Science",
      courses: [
        { name: "Data Structures", code: "CS 225" },
        { name: "Systems Programming", code: "CS 341" },
        { name: "Database Systems", code: "CS 411" },
        { name: "Applied Machine Learning", code: "CS 441" },
        { name: "Computer Architecture", code: "CS 233" },
        { name: "Software Design Lab", code: "CS 222" },
      ],
    },
    {
      group: "Statistics & Math",
      courses: [
        { name: "Statistics & Probability I & II", code: "STAT 400, 410" },
        { name: "Statistical Modeling I & II", code: "STAT 425, 426" },
        { name: "Numerical Methods", code: "CS 357" },
        { name: "Linear Algebra with Computational Applications", code: "MATH 257" },
      ],
    },
  ],
};

export const experience = [
  {
    org: "Corteva",
    logo: "/assets/logos/corteva.png",
    date: "May 2026 – Aug 2026",
    role: "Software Engineering Intern",
    location: "Johnston, Iowa",
    paragraphs: [
      "Helped rebuild a greenhouse scheduling app as a full-stack engineer, working across the ASP.NET Core backend and Angular frontend. I focused on making it dependable: restructuring the backend, securing open endpoints, closing a security hole, and setting up automated tests that had to pass before every deploy.",
    ],
  },
  {
    org: "AbbVie",
    logo: "/assets/logos/abbvie.png",
    date: "Jun 2024 – Aug 2024",
    role: "Data Engineering Intern",
    location: "North Chicago, Illinois",
    paragraphs: [
      "Built an automated data pipeline that pulled live readings from lab equipment, logged them, and flagged slowdowns that signaled a machine clog. It replaced manual monitoring and gave scientists back about half the time they spent watching experiments.",
    ],
  },
];

export const projects: {
  id?: string;
  name: string;
  stack: string;
  paragraphs: string[];
  links: SiteLink[];
}[] = [
  {
    id: "pearlmetric",
    name: "PearlMetric",
    stack: "C#, ASP.NET Core, Python, FastAPI, Angular, PostgreSQL, OpenCV, Docker",
    paragraphs: [
      "Tracks tooth shade changes from photos. An OpenCV service segments the tooth and matches it to 16 Vita shades using CIEDE2000 color distance, behind an authenticated API with 50+ tests.",
    ],
    links: [
      {
        label: "staging.pearlmetric.com",
        href: "https://staging.pearlmetric.com/",
        external: true,
      },
    ],
  },
  {
    name: "ListingLab",
    stack: "FastAPI, Angular, PostgreSQL, Redis, Vercel",
    paragraphs: [
      "Helps resellers price items from up to 400 eBay listings per search. Tukey IQR filtering and log-gap segmentation suggest buying ranges, with Redis caching, per-IP rate limits, and a locked OAuth refresh across serverless instances.",
    ],
    links: [
      {
        label: "listing-lab.vercel.app",
        href: "https://listing-lab.vercel.app/",
        external: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/matthewju06/ListingLab-eBay-listing-analyzer",
        external: true,
      },
    ],
  },
  {
    id: "tailor",
    name: "Tailor",
    stack: "TypeScript, Next.js, React, IndexedDB, Vercel AI SDK, LaTeX",
    paragraphs: [
      "Tailors your resume to a job listing with AI, without letting the model make things up. Code validates every suggested edit against your real experience with Zod schemas, and you approve each change before it's saved.",
    ],
    links: [
      {
        label: "tailor-ur-resume.vercel.app",
        href: "https://tailor-ur-resume.vercel.app/",
        external: true,
      },
    ],
  },
  {
    name: "MCP Weather Server",
    stack: "Python, FastMCP, Docker, Open-Meteo API",
    paragraphs: [
      "A Python MCP server for current conditions, forecasts, and alerts across 48,000+ cities.",
    ],
    links: [],
  },
  {
    name: "Locked In Toolbox",
    stack: "React, TypeScript, Supabase, SQL, REST APIs",
    paragraphs: [
      "A study platform that shows daily activity and tool usage in an analytics dashboard.",
    ],
    links: [
      {
        label: "Presentation",
        href: "https://docs.google.com/presentation/d/1-8PPp-UHHBu3jmKzqPbaIDZtX5yNaxF6-KkhTnra6D4/edit?usp=sharing",
        external: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/CS222-UIUC/fa25-fa25-team085",
        external: true,
      },
    ],
  },
  {
    name: "PokeNotify Auto Link Opener",
    stack: "JavaScript, HTML/CSS",
    paragraphs: [
      "A Chrome extension that watches Discord channels and opens matching links as messages arrive.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/matthewju06/PokeNotify-Autolink-Extension",
        external: true,
      },
    ],
  },
];

export const skills = [
  { label: "Languages", items: "Python, C#, TypeScript, C++, SQL" },
  { label: "Backend", items: "ASP.NET Core, EF Core, FastAPI, REST APIs" },
  {
    label: "Frontend",
    items: "Angular, React, Next.js, AG Grid, Tailwind CSS, Apache ECharts",
  },
  { label: "Data", items: "pandas, NumPy, OpenCV, matplotlib" },
  {
    label: "Databases",
    items: "PostgreSQL, Azure SQL, Redis, IndexedDB, Neon",
  },
  {
    label: "Tools",
    items: "Git, Docker, Azure DevOps, GitHub Actions, Microsoft Entra ID, Vercel, Clerk",
  },
  { label: "Testing", items: "Playwright, xUnit, pytest, Vitest" },
];
