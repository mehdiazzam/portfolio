export const content = {
  name: "Mehdi Azzam",
  role: "Frontend Developer",
  location: "Syria · Remote",
  hero: {
    greeting: "Hi, I'm",
    highlightName: "Mehdi",
    lastName: "Azzam",
    headline:
      "I build responsive web apps and landing pages with React and TypeScript. Clean code, clear UX, and interfaces that hold up in production.",
    features: [
      {
        icon: "code",
        label: "Clean & maintainable code with React and TypeScript",
      },
      {
        icon: "responsive",
        label: "Responsive layouts that work across devices",
      },
      {
        icon: "bolt",
        label: "Fast, accessible interfaces",
      },
    ],
  },
  about: {
    eyebrow: "About Me",
    body: "Passionate about building modern web apps with React, TypeScript, and Tailwind CSS. I focus on readable code, solid layout, and shipping interfaces that stay usable in production.",
    stats: [
      { icon: "years", label: "2+ Years Experience" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    headline: "Product frontend, client work, and earlier roles.",
    items: [
      {
        period: "2025 — Present",
        role: "Frontend Developer",
        org: "PharmaLink",
        description:
          "Frontend for a bilingual supply desk. Pharmacies order from warehouses, and both sides handle offers, invoices, and chat.",
      },
      {
        period: "Jan 2025 — Jun 2025",
        role: "Intern",
        org: "ZOVU",
        description:
          "Six-month remote internship on a restaurant operating system for point of sale, reservations, online orders, loyalty, and payments.",
      },
      {
        period: "Nov 2023 — Present",
        role: "Freelance Frontend Developer",
        org: "Self-employed",
        description:
          "Landing pages and web apps in React, TypeScript, and Tailwind CSS, from the design handoff through deployment.",
      },
      {
        period: "2021 — 2023",
        role: "Independent Distributor",
        org: "QNET",
        description:
          "Marketed QNET products directly to customers, across wellness, personal care, home, watches, and jewellery.",
      },
    ],
  },
  education: {
    eyebrow: "Education",
    items: [
      {
        period: "2022 — Present",
        title: "Information Technology",
        place: "SVU University",
        icon: "grad",
      },
      {
        period: "2021",
        title: "High School Degree",
        place: "General Secondary Education",
        icon: "book",
      },
    ],
  },
  contact: {
    headline: "Let's talk about your next frontend project.",
    subline: "Open for landing pages, marketing sites, and product UI work.",
    emailCta: "Email me",
    socialTitle: "Elsewhere",
    responseTime: "Usually reply within a day.",
  },
} as const;
