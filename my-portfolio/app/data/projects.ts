export type Project = {
  title: string;
  description: string;
  image: string;
  tools: string[];
  link: string;
};

export const projects: Project[] = [
  {
    title: "Soul Space",
    description:
      "A safe web space where students can freely share their thoughts and feelings.",
    image: "/soul-space.png",
    tools: ["HTML", "CSS"],
    link: "", // Replace "" with your live site or GitHub URL when ready
  },
  {
    title: "GuildShop Hub", // Replace with your actual project name
    description:
      "An Android-friendly mobile web platform designed for fast and convenient recharging on the go.",
    image: "/recharge-app.jpg",
    tools: ["Android Web"], // Update with the stack you used
    link: "", // Replace "" with your live site or GitHub URL when ready
  },
  {
    title: "More Coming Soon",
    description:
      "Stay tuned for future web and mobile development projects.",
    image: "",
    tools: [],
    link: "",
  },
];