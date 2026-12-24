import type { IconName, RichText } from "./types";

export interface ResumeEntry {
  title: string;
  lines: string[];
  date?: string;
  details?: RichText[];
}

export interface ResumeGroup {
  title: string;
  icon: IconName;
  entries: ResumeEntry[];
}

export const resumeColumns: ResumeGroup[][] = [
  [
    {
      title: "Education",
      icon: "ri:graduation-cap-fill",
      entries: [
        {
          title: "Minor in Data Science",
          lines: ["Your University (Jul 2022 to May 2024)"],
        },
        {
          title: "Bachelor of Engineering in Computer Engineering",
          lines: ["CGPA 9.0", "Your University (Aug 2020 to May 2024)"],
        },
      ],
    },
    {
      title: "Certifications",
      icon: "ri:award-fill",
      entries: [
        {
          title: "The Complete Node.js Developer Course",
          lines: ["Issued by Course Provider"],
          date: "Dec 2022",
        },
        { title: "SQL for Data Science", lines: ["Issued by Course Provider"], date: "Mar 2022" },
        {
          title: "Python Data Structures",
          lines: ["Issued by Your University"],
          date: "Aug 2020",
        },
      ],
    },
  ],
  [
    {
      title: "Work Experience",
      icon: "ri:briefcase-4-fill",
      entries: [
        { title: "Company", lines: ["Software Engineer"], date: "Jun 2024 to now" },
        {
          title: "Studio Name",
          lines: ["Web Development Intern"],
          date: "Sep 2022 to Oct 2022",
          details: [
            ["Built a responsive website for a local nonprofit"],
            [
              "Set up the domain and hosting at ",
              { text: "example.org", url: "https://example.org/" },
            ],
            [{ highlight: "Technologies:" }, " HTML, CSS, JavaScript, Git"],
          ],
        },
        {
          title: "University Lab",
          lines: ["Software Intern"],
          date: "Feb 2022 to Nov 2022",
          details: [
            ["Built a tracker for a student mentoring program, used by the whole department"],
            ["Wrote the backend in Django, with sign in, dashboards and meeting schedules"],
            ["Added charts for marks and an admin panel with search, filters and paging"],
            [{ highlight: "Technologies:" }, " Django, SQLite, Chart.js, Bootstrap"],
          ],
        },
      ],
    },
    {
      title: "Positions of Responsibility",
      icon: "ri:flag-fill",
      entries: [
        {
          title: "College Tech Fest",
          lines: ["Web Development Head"],
          date: "Feb 2023 to Mar 2023",
        },
        { title: "Coding Club", lines: ["Web Development Head"], date: "Jan 2023 to Feb 2023" },
      ],
    },
  ],
];
