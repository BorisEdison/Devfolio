export type IconName = `${"logos" | "simple-icons" | "ri"}:${string}`;

export type RichText = (string | { highlight: string } | { text: string; url: string })[];

export interface Link {
  label: string;
  url: string;
  icon: IconName;
}
