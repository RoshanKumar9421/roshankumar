// import React from "react";
//

import React from "react";
import Image from '../assets/new.jpg'


const NavBar = () => {
  return (
    <div className="flex justify-between text-2xl mb-16">
      
      <a
        href="#home"
        className="hover:text-blue-400 flex items-center gap-3 group hover:scale-105 transition-transform duration-300 cursor-pointer"
      >
        <img
          src={Image}
          alt="FoodExplorer Logo"
          className="w-20 h-20 sm:w-80 sm:h-80 rounded-full shadow-lg ring-2 ring-cyan-400 group-hover:ring-purple-500"
        />
      </a>

      <div className="flex items-center gap-10">
        <a
          href="#projects"
          className="hover:text-blue-400 bg-gradient-to- from-violet-300 to-cyan-100 bg-clip-text text-transparent font-bold"
        >
          Projects
        </a>
      </div>

    </div>
  );
};

export default NavBar;
