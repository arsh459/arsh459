export const profile = {
  name: "Arsh Goyal",
  role: "Frontend engineer",
  intro:
    "I build B2B products at OfBusiness in React, Next.js and TypeScript.",
  location: "Gurugram, India",
  email: "arshgoyal459@gmail.com",
  github: "https://github.com/arsh459",
  linkedin: "https://www.linkedin.com/in/arsh-goyal-nitkkr/",
};

export type Job = {
  company: string;
  title: string;
  period: string;
};

export const jobs: Job[] = [
  { company: "OfBusiness", title: "Software Engineer II", period: "January 2024 to now" },
  { company: "Socialboat", title: "Software Engineer", period: "September 2023 to January 2024" },
];

export type Project = {
  id: "board" | "chat";
  name: string;
  summary: string;
  stack: string;
  status?: string;
  demo?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    id: "board",
    name: "ApplyTrail",
    summary:
      "A job application tracker that keeps every application on one board, from wishlist to offer. The board talks to its own Spring Boot API behind a gateway.",
    stack: "Next.js, TypeScript, Spring Boot, PostgreSQL, Docker",
    status: "In progress",
  },
  {
    id: "chat",
    name: "Real-time chat",
    summary:
      "A messaging app in the style of WhatsApp Web, with live conversations over WebSockets, sign-in, and image and document sharing.",
    stack: "React, Redux, Socket.IO, Spring Boot, PostgreSQL",
    code: "https://github.com/arsh459/whatsapp",
  },
];

export const awards = ["AiIdea 2025", "Runner-up, Hackathon 2024"];
