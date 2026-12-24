import type { ImageMetadata } from "astro";
import borealisAi from "../assets/logos/borealis-ai.png";
import commbank from "../assets/logos/commbank.svg?url";
import horizon from "../assets/logos/horizon.svg?url";
import nearmap from "../assets/logos/nearmap.png";
import stardash from "../assets/logos/stardash.svg?url";
import turbopilot from "../assets/logos/turbopilot.svg?url";
import yelp from "../assets/logos/yelp.svg?url";

type Logo = string | ImageMetadata;

export interface Job {
  company: string;
  logo: Logo;
  place: string;
  roles: { title: string; dates: string }[];
  summary: string;
}

export interface Project {
  name: string;
  logo: Logo;
  url: string;
  summary: string;
}

export const links = [
  { label: "GitHub", url: "https://github.com/martinabeleda" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/mabeleda/" },
  { label: "Twitter", url: "https://twitter.com/martinabeleda" },
];

export const jobs: Job[] = [
  {
    company: "Turbopilot",
    logo: turbopilot,
    place: "Vancouver",
    roles: [{ title: "Founder", dates: "2026 – Present" }],
    summary:
      "Helping small businesses get recommended by AI assistants and hand off their busywork to AI tools.",
  },
  {
    company: "Yelp",
    logo: yelp,
    place: "Vancouver",
    roles: [
      { title: "Staff Software Engineer", dates: "Jun 2025 – Sep 2026" },
      { title: "Senior Software Engineer", dates: "Jan 2023 – Jun 2025" },
    ],
    summary:
      "Tech lead for bot detection in Trust & Safety. Took machine learning detection from zero to production on billions of events a day.",
  },
  {
    company: "Borealis AI",
    logo: borealisAi,
    place: "Vancouver",
    roles: [
      { title: "ML Software Engineer II", dates: "Mar 2022 – Jan 2023" },
    ],
    summary:
      "Led the move to Kubeflow on the ML Platform team, with templates and tooling adopted by three product teams.",
  },
  {
    company: "Nearmap",
    logo: nearmap,
    place: "Sydney",
    roles: [
      { title: "Machine Learning Engineer", dates: "Apr 2019 – Feb 2022" },
      { title: "ML Research Intern", dates: "Jul 2018 – Jan 2019" },
    ],
    summary:
      "Owned production inference for the launch of Nearmap AI, running over petabytes of aerial imagery on up to 1,000 GPU nodes at a tenth of the original cost.",
  },
  {
    company: "Commonwealth Bank",
    logo: commbank,
    place: "Sydney",
    roles: [{ title: "Data Science Intern", dates: "Dec 2016 – Feb 2017" }],
    summary:
      "Built an algorithm that locates merchants with missing locations from nearby transactions.",
  },
];

export const projects: Project[] = [
  {
    name: "Stardash",
    logo: stardash,
    url: "https://stardash.site",
    summary:
      "An independent dashboard for SpaceX: Starlink satellites, launches, sites and quarterly results.",
  },
  {
    name: "Horizon",
    logo: horizon,
    url: "https://horizonfinances.ca",
    summary:
      "Free Canadian calculators for retirement, mortgages and tax. No sign-up.",
  },
  {
    name: "Turbopilot",
    logo: turbopilot,
    url: "https://turbopilot.ca",
    summary: "AI consulting for small businesses in Vancouver and across Canada.",
  },
];
