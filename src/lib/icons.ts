import { icons as logos } from "@iconify-json/logos";
import { icons as ri } from "@iconify-json/ri";
import { icons as simpleIcons } from "@iconify-json/simple-icons";
import { getIconData, iconToSVG, replaceIDs } from "@iconify/utils";
import type { IconName } from "../data/types";

const sets = { logos, ri, "simple-icons": simpleIcons };

export function iconSvg(name: IconName): { viewBox: string; body: string } {
  const [prefix, iconName] = name.split(":") as [keyof typeof sets, string];
  const data = getIconData(sets[prefix], iconName);
  if (!data) {
    throw new Error(`Unknown icon: ${name}`);
  }
  const svg = iconToSVG(data);
  return { viewBox: svg.attributes.viewBox, body: replaceIDs(svg.body) };
}
