export type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  label: string;
  contribution?: boolean;
  demo?: string;
  preview?: string;
  color?: string;
};

const github = "https://github.com/pranavperingeth/";

export const projects: Project[] = [
  {
    id: "drivschoolweb",
    title: "DrivSchoolWeb",
    label: "React · Three.js · GSAP",
    color: "#ffd34d",
    description:
      "An interactive driving school website with a 3D driving scene, course information and enquiry links. A demo of the custom websites I can build for local businesses.",
    url: github + "DrivingScoolWeb",
    demo: "https://pranavperingeth.github.io/DrivingScoolWeb/",
    preview: "https://pranavperingeth.github.io/DrivingScoolWeb/",
  },
  {
    id: "leaguesim",
    title: "LeagueSim",
    label: "Flask · SQLite",
    color: "#bcf96b",
    description:
      "Run an eFootball league with friends. Share a join code, manage fixtures and watch the standings change as you enter scores or scan match screenshots.",
    url: github + "football-league-simulator",
    demo: "https://leaguesim.pythonanywhere.com/",
  },
  {
    id: "resume2portfolio",
    title: "Resume2Portfolio",
    label: "Gemini · React",
    color: "#bc9aff",
    description:
      "Upload a PDF résumé to generate a static portfolio site. Refine it by chatting with the AI or edit the code directly in the browser.",
    url: github + "Resume2Portfolio--CSEA-AI-ML-Task",
  },
  {
    id: "maze-runner",
    title: "Maze Runner",
    label: "Q-learning · C++",
    color: "#55e2ff",
    description:
      "An agent learns to navigate a maze by trying moves and updating a table of rewards. Explore the interactive sandbox or compare the Python, Gymnasium and C++ implementations.",
    url: github + "Maze-Runner-CSEA-AI-ML-",
    demo: "https://pranavperingeth.github.io/Maze-Runner-CSEA-AI-ML-/",
  },
  {
    id: "sih-project",
    title: "ChainTrace",
    label: "SIH 2026 · Neo4j",
    color: "#ff9962",
    description:
      "For Smart India Hackathon 2026, our team, Blockies, built ChainTrace to trace cryptocurrency transactions and identify exchanges linked to suspected fraud.",
    url: github + "SIH-26",
  },
  {
    id: "whatsapp-automator",
    color: "#54eda3",
    title: "WhatsApp Automator",
    label: "JavaScript",
    description:
      "I built a bot that posts Codeforces and LeetCode contest updates to a WhatsApp group so everyone can follow the contest schedule in one place.",
    url: github + "WhatsApp-automator",
  },
  {
    id: "talkingterm",
    color: "#2fd4b5",
    title: "TalkingTerm",
    label: "Python",
    description:
      "Describe a task in plain language and TalkingTerm turns it into a Linux terminal command. It’s an open-source AI assistant for working in the shell.",
    url: github + "Talkingterm",
  },
  {
    id: "todofrme",
    color: "#ff87ca",
    title: "Todofrme",
    label: "Web",
    description:
      "A personal watchlist for saving things you want to watch later and finding them again in one place.",
    url: github + "Todofrme",
  },
  {
    id: "tathva",
    color: "#ffb21c",
    title: "Tathva",
    label: "tathva.org",
    contribution: true,
    description:
      "I contributed to the main website for Tathva, NIT Calicut’s technical festival.",
    url: "https://tathva.org/",
  },
  {
    id: "tathack",
    color: "#a7a4ff",
    title: "TatHack",
    label: "tathack.tathva.org",
    contribution: true,
    description:
      "I contributed to the website for TatHack, Tathva’s flagship hackathon. The site guides teams from the online preliminary round to the final at NIT Calicut.",
    url: "https://tathack.tathva.org/",
  },
];
