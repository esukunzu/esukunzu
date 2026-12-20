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
    title: "SYSTIM",
    description: "A school cleanliness reporting concept for identifying and reporting issues across classrooms and campus spaces.",
    year: "2026 - 2027",
    category: "Web Development",
    tags: ["Product design", "Web"],
    featured: true,
    image: "/public/images/SYSTIM_LOGIN.png",
    liveUrl: "https://testing-tow.vercel.app",
  },
  
];
