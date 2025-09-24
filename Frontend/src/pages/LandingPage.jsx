import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../pages/LandingPage.css";

const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
   
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
     
      <nav className="bg-black text-white fixed top-0 w-full z-50 flex items-center justify-between px-12 py-4 border-b-[3px] border-[#C6A962]">
  
        <div className="flex items-center space-x-8 text-sm">
          <a href="#explore" className="hover:text-gray-300 transition">
            EXPLORE CREATORS
          </a>
          <a href="#why-us" className="hover:text-gray-300 transition">
            WHY US
          </a>
        </div>

        
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center">
          <img
            src="/src/assets/logo.png"
            alt="logo"
            className="h-17 w-400 object-contain"
          />
        </div>

      
        <div className="flex items-center space-x-4 text-sm">
          <Link to="/Login" className="text-white hover:text-gray-300 transition">
            <button className="bg-[#C6A962] text-black font-medium py-2 px-5 rounded-full hover:bg-[#B69052] transition">
              Log In
            </button>
          </Link>
          <button className="bg-[#C6A962] text-black font-medium py-2 px-5 rounded-full hover:bg-[#B69052] transition">
            Join as creator
          </button>
          
         
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-screen pt-20">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-0 z-3"></div>
          <img
            src="/src/assets/background.jpg"
            alt="background"
            className="w-500 h-230 opacity-100 z-1"
          />
          <div className="abosulte bottom-0 w-full h-24 bg-black"></div>"
        </div>

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-12 leading-tight">
            Book your perfect shot, <br />
            right around the corner
          </h1>

          {/* Search Bar at bottom */}
          <div className="absolute bottom-50 w-full flex justify-center px-3">
            <form
              onSubmit={handleSearch}
              className="flex items-center w-full max-w-xl bg-white/90 rounded-full overflow-hidden shadow-lg"
            >
              <div className="pl-4 text-gray-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Enter your city to find creators"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 text-black focus:outline-none placeholder-gray-500 bg-transparent"
              />
              <button
                type="submit"
                className="bg-[#C6A962] text-black px-6 py-3 font-medium hover:bg-[#B69052] transition"
              >
                search
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
