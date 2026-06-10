import type { IconType } from "react-icons";
import { FaPhotoVideo } from "react-icons/fa";
import {
  SiCss3,
  SiDjango,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
} from "react-icons/si";

export interface Skill {
  id: string;
  icon: IconType;
  name: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export const SKILLS_LIST: SkillGroup[] = [
  {
    title: "Skills",
    items: [
      { id: "s-1", icon: SiPython, name: "Python" },
      { id: "s-2", icon: SiJavascript, name: "JavaScript" },
      { id: "s-3", icon: SiCss3, name: "CSS" },
      { id: "s-4", icon: SiHtml5, name: "HTML" },
      {
        id: "s-5",
        icon: FaPhotoVideo,
        name: "Video & Photography Editing",
      },
      { id: "s-6", icon: SiReact, name: "React" },
      { id: "s-7", icon: SiDjango, name: "Django" },
    ],
  },
];
