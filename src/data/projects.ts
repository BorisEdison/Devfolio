import type { ImageMetadata } from "astro";
import devfolio from "../assets/projects/devfolio.webp";
import blog from "../assets/projects/blog.webp";
import nonprofit from "../assets/projects/nonprofit.webp";
import tracker from "../assets/projects/tracker.webp";
import type { IconName } from "./types";

export interface Technology {
  name: string;
  icon: IconName;
  background: string;
  text: "light" | "dark";
}

export const technologies = {
  astro: { name: "Astro", icon: "simple-icons:astro", background: "#bc52ee", text: "dark" },
  bootstrap: {
    name: "Bootstrap",
    icon: "simple-icons:bootstrap",
    background: "#7952b3",
    text: "light",
  },
  chartjs: {
    name: "Chart.js",
    icon: "simple-icons:chartdotjs",
    background: "#f67174",
    text: "dark",
  },
  css: { name: "CSS", icon: "simple-icons:css", background: "#2a93c9", text: "dark" },
  django: { name: "Django", icon: "simple-icons:django", background: "#0c4b33", text: "light" },
  express: { name: "Express", icon: "simple-icons:express", background: "#212529", text: "light" },
  html: { name: "HTML", icon: "simple-icons:html5", background: "#e75028", text: "dark" },
  javascript: {
    name: "JavaScript",
    icon: "simple-icons:javascript",
    background: "#f5d032",
    text: "dark",
  },
  nodejs: { name: "Node.js", icon: "simple-icons:nodedotjs", background: "#87c929", text: "dark" },
  postgresql: {
    name: "PostgreSQL",
    icon: "simple-icons:postgresql",
    background: "#336791",
    text: "light",
  },
  python: { name: "Python", icon: "simple-icons:python", background: "#3f78a8", text: "light" },
  react: { name: "React", icon: "simple-icons:react", background: "#61dafb", text: "dark" },
  sqlite: { name: "SQLite", icon: "simple-icons:sqlite", background: "#0a6cb0", text: "light" },
  typescript: {
    name: "TypeScript",
    icon: "simple-icons:typescript",
    background: "#3178c6",
    text: "light",
  },
} satisfies Record<string, Technology>;

export interface Project {
  name: string;
  image: ImageMetadata;
  imageAlt: string;
  summary: string;
  date: string;
  built: Technology[];
  source?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    name: "Devfolio",
    image: devfolio,
    imageAlt: "The Devfolio home page, with a name, a headline and an illustration of a developer",
    summary:
      "A single page portfolio built with Astro, with light and dark themes and no frameworks at runtime. Works on every screen size.",
    date: "Dec 2022 to now",
    built: [technologies.astro, technologies.typescript, technologies.css, technologies.html],
    source: "https://github.com/BorisEdison/Devfolio",
    live: "https://devfolio.borisedison.in/",
  },
  {
    name: "Task Tracker",
    image: tracker,
    imageAlt: "A task board with three columns of cards",
    summary: "A shared task board for small teams, with due dates, labels and a weekly summary.",
    date: "Feb 2022 to Nov 2022",
    built: [technologies.react, technologies.nodejs, technologies.express, technologies.postgresql],
  },
  {
    name: "Blog Platform",
    image: blog,
    imageAlt: "A blog home page with a list of posts",
    summary: "A blogging site where people sign up, write posts and follow other writers.",
    date: "Jul 2022 to Oct 2022",
    built: [technologies.django, technologies.python, technologies.bootstrap, technologies.sqlite],
  },
  {
    name: "Nonprofit Website",
    image: nonprofit,
    imageAlt: "A nonprofit's home page with a large banner photo",
    summary:
      "A fast static website for a local nonprofit, with event listings and a volunteer page.",
    date: "Oct 2021 to Feb 2022",
    built: [technologies.html, technologies.css, technologies.javascript, technologies.chartjs],
  },
];
