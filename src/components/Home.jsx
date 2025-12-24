import React from "react";
import TechCarousel from "./Technology";
import GitHubStats from "./GithubStats";
import ProjectCard from "./ProjectCard";
import Footer from "./Footer";
import Tool from "./Tool";
import WorkExp from "./WorkExp";
import NavBar from "./NavBar";

import LeetcodeStats from "./LeetcodeStats";


const projects = [
  {
    title: " Largest Crypto Marketplace",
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

const Home = () => {
  return (
    <>
      <div className="w-full px-4 py-10 max-w-[900px] mx-auto text-white font-serif font-bold">
        {/* Navbar */}
        <NavBar />

        {/* INtrooo */}
        <div className="flex  flex-col gap-2 mb-12">
          <p className="text-sky-400 text-2xl">Hi I am,</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-2">Roshan  Kumar.</h1>
          <h3 className="text-4xl md:text-6xl font-semibold text-gray-600 ">
            I love to do Problem Solving .
          </h3>

          <p className="text-lg md:text-xl text-gray-400 max-w-screen-">
           Frontend Developer (HTML, CSS, JavaScript) | Learning Backend & Full Stack Web Dev | DSA in C++ | Aspiring Web3 Developer || Open Source Contributor (GSSoc and Hactoberfest).
          </p>
        </div>

       {/* resume button */}
        <button
          onClick={() =>
            window.open(
              "https://drive.google.com/file/d/1tMx4YFce9D-vyujL2yBsYUcYRTuwMUzw/view?usp=sharing",
              "_blank"
            )
          }
          className="relative inline-flex h-12 active:scale-95 transistion overflow-hidden rounded-lg  focus:outline-none mb-14"
        >
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#555_0%,#777_50%,#999_100%)]"></span>
          <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl gap-2 undefined">
            Resume
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 448 512"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M429.6 92.1c4.9-11.9 2.1-25.6-7-34.7s-22.8-11.9-34.7-7l-352 144c-14.2 5.8-22.2 20.8-19.3 35.8s16.1 25.8 31.4 25.8H224V432c0 15.3 10.8 28.4 25.8 31.4s30-5.1 35.8-19.3l144-352z"></path>
            </svg>
          </span>
        </button>

        {/* technologia */}
        <div>
          <TechCarousel />
        </div>

        {/* github */}
        <div className="mb-16">
          <GitHubStats username="RoshanKumar9421" />
        </div>

        <div className="mb-16">
          <LeetcodeStats  username="Roshankumar9421"/>
        </div>

        {/* exp */}
        <WorkExp />

        {/* project */}
        <div className="mt-16 pl-5 pr-5 ">
          <div className="text-4xl mb-5">Projects</div>
          <div className="grid grid-cols-1 md:grid-cols-2  gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
              />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Footer />
        </div>
      </div>
    
     {/* tool */}
      <div className="relative pt-5">
        <Tool />
      </div>
    </>
  );
};

export default Home;