import React from "react";
import ProjectCard from "../components/ProjectCard";
import Bg from "../components/Bg";

import Footer from "../components/Footer";
import Tool from "../components/Tool";
import NavBar from "../components/NavBar";
import Scroller from "../components/Scroller";

const projects = [
 {
    title: " Largest Crypto Marketplace" ,
    description:
      "A largest Crypto marketplace , Where user can see the Bitcoin price on the daily Basis Live Market Data  Real Time Prices , Marketing Caps, and Ranking for 100+ coins",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      
    ],
    githubUrl: "https://github.com/RoshanKumar9421/CryptoCurrency",
    liveUrl: "https://crypto-currency-beta-seven.vercel.app/",
  },
  {
    title: "Quick Ai",
    description:
      "Design a site Where anyone can login and use the site , In this Generate Blogs, Generate Images And Review Resume , And Remove Object from the Images",
    technologies: ["React.js", "JavaScript", "Tailwind css", "Neon", "Clerk", "Gemini"],
    githubUrl: "https://github.com/RoshanKumar9421/ai-fullstack",
    liveUrl: "https://ai-fullstack-three.vercel.app/",
  },
  {
    title: "Netflix Clone",
    description:
      " Design a website Where All the Netflix Trailer Is playing",
    technologies: ["React", "javascript", "Node.js", "Firefox"],
    githubUrl: "https://github.com/RoshanKumar9421/netflix-clone",
    liveUrl: "https://netflix-clone-xi-ochre.vercel.app/login",
  },
];

const Projects = () => {
  return (
    <>
      <Scroller />
      <div className="relative min-h-screen w-full overflow-x-hidden scroll-smooth">
        <Bg />
        <div className="relative z-10 max-w-[1000px] mx-auto px-4 md:px-8 py-10">
          <NavBar />
          <h1 className="bg-gradient-to- from-violet-400 to-cyan-400 bg-clip-text text-transparent text-4xl font-bold text-center mb-10">
            My Projects
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
        <div className="mt-16">
          <Footer />
        </div>
      </div>

      <div className="relative pt-16">
        <Tool />
      </div>
    </>
  );
};

export default Projects;