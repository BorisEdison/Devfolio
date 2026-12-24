import type { IconName, RichText } from "./types";

export const about: RichText[] = [
  [
    "Hello, I'm Your Name, a ",
    { highlight: "software engineer" },
    " who enjoys building fast, accessible websites and the systems behind them. I like ",
    { highlight: "clean architecture" },
    " and ",
    { highlight: "untangling hard problems" },
    ", and I do my best work with a team around me.",
  ],
  [
    "When I'm not coding, I'm usually ",
    { highlight: "reading" },
    ", out on a ",
    { highlight: "long walk" },
    ", or trying a recipe I found on ",
    { text: "a blog", url: "https://example.com/" },
    ".",
  ],
];

export const interests: { label: string; icon: IconName }[] = [
  { label: "Web Development", icon: "ri:html5-fill" },
  { label: "Frontend Development", icon: "ri:bootstrap-fill" },
  { label: "Backend Development", icon: "ri:database-2-fill" },
  { label: "Open Source", icon: "ri:open-source-fill" },
  { label: "Domains & DNS", icon: "ri:global-line" },
  { label: "Programming", icon: "ri:code-s-slash-line" },
  { label: "Web Hosting", icon: "ri:cloud-fill" },
  { label: "Product Design", icon: "ri:pencil-ruler-2-fill" },
];
