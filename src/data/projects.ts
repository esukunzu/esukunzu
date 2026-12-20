export type Project = {
  title: string;
  description: string;
  year: string;
  category: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
};

// Add projects here. Put image files in public/images/projects/.
export const projects: Project[] = [
  {
    title: "sySTIm",
    description: "A school cleanliness reporting concept for identifying and reporting issues across classrooms and campus spaces.",
    year: "2026",
    category: "UI / UX",
    tags: ["Product design", "Web"],
    featured: true,
  },
];
