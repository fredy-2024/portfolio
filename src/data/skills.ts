import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { SiCplusplus, SiExpress, SiMongodb, SiMysql } from "react-icons/si";
import type { SkillCategory } from "../types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "C", icon: FaCode },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: FaJs },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "React.js", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    title: "Core & Tools",
    skills: [
      { name: "Data Structures", icon: FaCode },
      { name: "Algorithms", icon: FaCode },
      { name: "OOP", icon: FaCode },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGitAlt },
      { name: "VS Code", icon: FaCode },
      { name: "Databases", icon: FaDatabase },
    ],
  },
];
