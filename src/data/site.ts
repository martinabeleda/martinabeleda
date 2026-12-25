import type { ImageMetadata } from "astro";
import borealisAi from "../assets/logos/borealis-ai.png";
import commbank from "../assets/logos/commbank.svg?url";
import nearmap from "../assets/logos/nearmap.png";
import turbopilot from "../assets/logos/turbopilot.svg?url";
import yelp from "../assets/logos/yelp.svg?url";
import horizonShot from "../assets/projects/horizon.webp";
import stardashShot from "../assets/projects/stardash.webp";
import turbopilotShot from "../assets/projects/turbopilot.webp";

export interface Job {
  company: string;
  url: string;
  logo: string;
  dates: string;
  title: string;
  earlierTitles?: string[];
  summary: string;
  tags?: string[];
}

export interface Project {
  name: string;
  url: string;
  image: ImageMetadata;
  summary: string;
}

export const jobs: Job[] = [
  {
    company: "Turbopilot",
    url: "https://turbopilot.ca",
    logo: turbopilot,
    dates: "2026 – Present",
    title: "Founder",
    summary:
      "Helping small businesses get recommended by AI assistants and hand off their busywork to AI tools.",
  },
  {
    company: "Yelp",
    url: "https://www.yelp.com",
    logo: yelp,
    dates: "Jan 2023 – Sep 2026",
    title: "Staff Software Engineer",
    earlierTitles: ["Senior Software Engineer"],
    summary:
      "Tech lead for bot detection in Trust & Safety. Took machine learning detection from zero to production on billions of events a day.",
    tags: ["Python", "Spark", "Flink", "XGBoost", "Iceberg", "dbt"],
  },
  {
    company: "Borealis AI",
    url: "https://rbcborealis.com",
    logo: borealisAi.src,
    dates: "Mar 2022 – Jan 2023",
    title: "ML Software Engineer II",
    summary:
      "Led the move to Kubeflow on the ML Platform team, with templates and tooling adopted by three product teams.",
    tags: ["Python", "Kubeflow", "NNI", "Slurm"],
  },
  {
    company: "Nearmap",
    url: "https://www.nearmap.com",
    logo: nearmap.src,
    dates: "Jul 2018 – Feb 2022",
    title: "Machine Learning Engineer",
    earlierTitles: ["ML Research Intern"],
    summary:
      "Owned production inference for the launch of Nearmap AI, running over petabytes of aerial imagery on up to 1,000 GPU nodes at a tenth of the original cost.",
    tags: ["Python", "TensorFlow", "Kubeflow", "Kubernetes", "AWS"],
  },
  {
    company: "Commonwealth Bank",
    url: "https://www.commbank.com.au",
    logo: commbank,
    dates: "Dec 2016 – Feb 2017",
    title: "Data Science Intern",
    summary:
      "Built an algorithm to place merchants with no recorded location, using nearby transactions.",
    tags: ["R"],
  },
];

export const projects: Project[] = [
  {
    name: "Stardash",
    url: "https://stardash.site",
    image: stardashShot,
    summary:
      "An independent dashboard for SpaceX: Starlink satellites, launches, sites and quarterly results.",
  },
  {
    name: "Horizon",
    url: "https://horizonfinances.ca",
    image: horizonShot,
    summary:
      "Free Canadian calculators for retirement, mortgages and tax. No sign-up.",
  },
  {
    name: "Turbopilot",
    url: "https://turbopilot.ca",
    image: turbopilotShot,
    summary: "AI consulting for small businesses in Vancouver and across Canada.",
  },
];
