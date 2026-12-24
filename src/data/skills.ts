import type { IconName } from "./types";

export interface SkillGroup {
  title: string;
  skills: { name: string; icon: IconName }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      { name: "C", icon: "logos:c" },
      { name: "C++", icon: "logos:c-plusplus" },
      { name: "Python", icon: "logos:python" },
      { name: "JavaScript", icon: "logos:javascript" },
      { name: "TypeScript", icon: "logos:typescript-icon" },
      { name: "Java", icon: "logos:java" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: "logos:html-5" },
      { name: "CSS", icon: "logos:css-3" },
      { name: "Tailwind CSS", icon: "logos:tailwindcss-icon" },
      { name: "Angular", icon: "logos:angular-icon" },
      { name: "Bootstrap", icon: "logos:bootstrap" },
      { name: "Astro", icon: "logos:astro-icon" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Django", icon: "logos:django-icon" },
      { name: "Express", icon: "logos:express" },
      { name: "Node.js", icon: "logos:nodejs-icon" },
      { name: "Strapi", icon: "logos:strapi-icon" },
    ],
  },
  {
    title: "Cloud",
    skills: [
      { name: "AWS", icon: "logos:aws" },
      { name: "Heroku", icon: "logos:heroku-icon" },
      { name: "Netlify", icon: "logos:netlify-icon" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: "logos:mongodb-icon" },
      { name: "SQLite", icon: "logos:sqlite" },
      { name: "MySQL", icon: "logos:mysql-icon" },
      { name: "PostgreSQL", icon: "logos:postgresql" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Nginx", icon: "logos:nginx" },
      { name: "Figma", icon: "logos:figma" },
      { name: "Linux", icon: "logos:linux-tux" },
      { name: "GitHub", icon: "logos:github-icon" },
      { name: "Git", icon: "logos:git-icon" },
      { name: "Docker", icon: "logos:docker-icon" },
      { name: "Postman", icon: "logos:postman-icon" },
      { name: "VS Code", icon: "logos:visual-studio-code" },
      { name: "Replit", icon: "logos:replit-icon" },
    ],
  },
];
