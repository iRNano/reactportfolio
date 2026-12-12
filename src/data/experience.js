// Career landmarks along the trail, from the bottom of the mountain up.
// Wording follows the CV. `impact` (optional) is shown highlighted on the
// card: keep it to one measurable result.

export const experience = [
  {
    landmark: "Trailhead",
    rail: "Finastra",
    role: "Associate Technical Customer Support Advisor",
    company: "Finastra",
    period: "Feb 2016 – Oct 2018",
    points: [
      "Gave development teams reproducible, structured root-cause analyses of defects in legacy e-banking systems (IBM iSeries / AS400).",
      "Fixes started from a confirmed cause instead of a guess.",
    ],
    tags: ["Root-cause analysis", "Debugging", "E-banking"],
  },
  {
    landmark: "Switchback",
    rail: "TELUS",
    role: "Application Support",
    company: "TELUS International Philippines",
    period: "Jul 2019 – Jan 2020",
    points: [
      "Kept critical applications running as Tier 2 support.",
      "Ran root-cause analysis on major incidents and coordinated them through to resolution and closure.",
    ],
    tags: ["Tier 2 support", "Incident management", "Root-cause analysis"],
  },
  {
    landmark: "Base camp",
    rail: "Zuitt",
    role: "Full Stack Web Development",
    company: "Zuitt Coding Bootcamp",
    period: "Jan – May 2020",
    points: [
      "Moved from supporting software to building it.",
      "Capstone: Nagrand Resort & Spa, a MERN hotel booking system.",
    ],
    tags: ["React", "Node", "Express", "MongoDB"],
  },
  {
    landmark: "The ridge",
    rail: "Sqreem",
    role: "Software Engineer",
    company: "Sqreem Technologies",
    period: "Sep 2020 – Mar 2022",
    points: [
      "Modernized legacy applications by migrating them to React frontends built with React, Redux, Ant Design and Sass.",
      "Improved analytics coverage and SEO across the company's applications.",
    ],
    tags: ["React", "Redux", "Sass"],
  },
  {
    landmark: "High camp",
    rail: "Accenture",
    role: "Applications Development Analyst",
    company: "Accenture",
    period: "Apr 2022 – Nov 2023",
    impact: "10+ shopping-centre sites on one themeable component set",
    points: [
      "Built themeable React components for Sitecore CMS for an Australian real estate client, each site with its own brand theme.",
      "Implemented SEO, analytics tracking and responsive UI.",
      "Turned UI/UX designs into production-ready React within agile sprints.",
    ],
    tags: ["React", "Sitecore Headless", "Theming", "SEO"],
  },
  {
    landmark: "Summit push",
    rail: "Accenture Sr.",
    role: "Applications Development Senior Analyst",
    company: "Accenture",
    period: "Dec 2023 – Present",
    impact: "20+ story-point epics: from a two-week sprint to one day",
    points: [
      "Designed an end-to-end agentic workflow: custom agents in GitHub Copilot Chat take each epic from POC analysis to a merge request, while the team keeps code review and business decisions.",
      "Introduced living specs (FEATURE.md per React feature, MODULE.md per Spring Boot module) to keep AI output accurate and free of drift.",
      "Ships React and TypeScript features for high-security financial services: asset management and credit risk tools.",
    ],
    tags: ["TypeScript", "Agentic workflows", "Storybook", "Jest"],
  },
];
