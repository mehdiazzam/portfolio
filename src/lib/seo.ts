import { social } from "./social";
import { projects } from "./projects";

export const SITE = {
  name: "Mehdi Azzam",
  role: "Frontend Developer",
  title: "Mehdi Azzam | Frontend Developer",
  description:
    "Mehdi Azzam is a frontend developer specializing in React, TypeScript, and Tailwind CSS. Explore portfolio projects, freelance work, and product UI case studies.",
  url: "https://mehdiazzam.github.io/portfolio/",
  origin: "https://mehdiazzam.github.io",
  imagePath: "og-image.jpg",
  locale: "en_US",
  keywords: [
    "Mehdi Azzam",
    "Frontend Developer",
    "React Developer",
    "TypeScript",
    "Tailwind CSS",
    "Portfolio",
    "Web Developer",
    "Syria",
    "Remote Frontend Developer",
  ],
} as const;

export function absoluteUrl(path = ""): string {
  if (!path) return SITE.url;
  if (/^https?:\/\//i.test(path)) return path;
  const base = SITE.url.replace(/\/$/, "");
  const cleaned = path.replace(/^\//, "").replace(/^portfolio\//, "");
  return `${base}/${cleaned}`;
}

export function siteImageUrl(): string {
  return absoluteUrl(SITE.imagePath);
}

export function homeSeo() {
  return {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    image: siteImageUrl(),
    type: "website" as const,
  };
}

export function projectSeo(projectId: string) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) {
    return homeSeo();
  }

  const cover = project.images[0]?.src;
  const coverPath = cover
    ? cover.replace(new RegExp(`^${import.meta.env.BASE_URL}`), "")
    : SITE.imagePath;

  return {
    title: `${project.title} | ${SITE.name} Portfolio`,
    description: `${project.summary} Built with ${project.stack.slice(0, 4).join(", ")}.`,
    url: absoluteUrl(`#/projects/${project.id}`),
    image: absoluteUrl(coverPath),
    type: "article" as const,
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: SITE.role,
    description: SITE.description,
    url: SITE.url,
    image: absoluteUrl("mehdi.jpg"),
    email: social.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "SY",
    },
    sameAs: [social.github, social.linkedin],
    knowsAbout: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Frontend Development",
      "Responsive Web Design",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE.name} Portfolio`,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: SITE.name,
      url: SITE.url,
    },
  };
}

export function projectsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected frontend projects",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`#/projects/${project.id}`),
      name: project.title,
      description: project.summary,
    })),
  };
}
