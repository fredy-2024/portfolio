import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    title: "Fitness Tracking Web App",
    description:
      "Full-stack fitness tracking platform focused on consistency, progress tracking, and clean user workflows.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    highlights: [
      "Implemented authentication system with protected routes",
      "Built structured workout logging and progress flow",
      "Designed responsive UI for mobile and desktop devices",
    ],
  },
  {
    title: "Simon Game",
    description:
      "Interactive memory game with progressively harder sequences and responsive visual feedback.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Added dynamic color sequence generation",
      "Implemented DOM-based user input validation",
      "Designed instant game-over and restart state transitions",
    ],
  },
  {
    title: "Resume Screening ML Model",
    description:
      "Machine-learning powered resume classification system for faster candidate filtering.",
    tech: ["Python", "SVM", "TF-IDF", "Streamlit"],
    highlights: [
      "Trained model using TF-IDF feature engineering and SVM",
      "Built real-time prediction interface with Streamlit",
      "Optimized preprocessing to improve classification consistency",
    ],
  },
];
