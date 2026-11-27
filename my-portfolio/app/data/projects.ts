// The shape of one project
export type Project = {
  title: string;
  description: string;
  image: string; // leave "" if there is no picture yet
  tools: string[];
  link: string; // leave "" if there is no link yet (shows "Coming Soon")
};

// The list of all my projects.
// When you finish a real project, fill in the image, tools, and link.
export const projects: Project[] = [
  {
    title: "Project One",
    description: "This project is coming soon. Stay tuned!",
    image: "",
    tools: [],
    link: "",
  },
  {
    title: "Project Two",
    description: "This project is coming soon. Stay tuned!",
    image: "",
    tools: [],
    link: "",
  },
  {
    title: "Project Three",
    description: "This project is coming soon. Stay tuned!",
    image: "",
    tools: [],
    link: "",
  },
];