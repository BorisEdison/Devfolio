import type { Link } from "./types";

export const profile = {
  name: "Your Name",
  headline: "Software Engineer at Company",
  description: "Your Name is a software engineer who builds fast, accessible websites.",
  email: "hello@example.com",
  location: ["City, State", "Country"],
};

export const socials: Link[] = [
  { label: "GitHub", url: "https://github.com/", icon: "ri:github-fill" },
  { label: "LinkedIn", url: "https://www.linkedin.com/", icon: "ri:linkedin-box-fill" },
  { label: "Instagram", url: "https://www.instagram.com/", icon: "ri:instagram-fill" },
];

export const sourceCode = "https://github.com/BorisEdison/Devfolio";
