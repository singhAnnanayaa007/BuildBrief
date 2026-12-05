
import { templates } from "../data/templates";

export function generateBlueprint({ idea, branch, experience }) {
  const text = idea.toLowerCase();

  let template;

  if (
    text.includes("attendance") ||
    text.includes("student management") ||
    text.includes("college management")
  ) {
    template = templates.attendance;
  } else if (
    text.includes("ecommerce") ||
    text.includes("e-commerce") ||
    text.includes("shopping") ||
    text.includes("store")
  ) {
    template = templates.ecommerce;
  } else if (
    text.includes("chat") ||
    text.includes("messaging") ||
    text.includes("communication")
  ) {
    template = templates.chat;
  } else if (
    text.includes("portfolio") ||
    text.includes("resume") ||
    text.includes("personal website")
  ) {
    template = templates.portfolio;
  } else if (
    text.includes("task") ||
    text.includes("todo") ||
    text.includes("productivity")
  ) {
    template = templates.task;
  } else {
    template = templates.generic;
  }

  const level = experience.toLowerCase();

  let features = template.features[level];

  if (!features) {
    features = template.features.beginner;
  }

  const roadmap = [
    "Plan the project requirements and identify the target users",
    "Create wireframes and design the user interface",
    "Set up the React project and organize the components",
    "Build the main frontend pages and features",
    "Add functionality and connect the required data",
    "Test the application and fix errors",
    "Deploy the project and prepare documentation",
  ];

  return {
    title: template.title,
    description: template.description,
    category: template.category,
    branch,
    experience,
    complexity: experience,
    duration:
      experience === "Beginner"
        ? "2–3 weeks"
        : experience === "Intermediate"
          ? "3–5 weeks"
          : "5–8 weeks",
    stack: template.stack,
    features,
    roadmap,
    branchTools: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Git and GitHub",
    ],
  };
}
