import React, { useState } from 'react';
import { ChevronRight, Zap, Calendar, CheckSquare, Code, PlusCircle } from 'lucide-react';
import NavBar from '../Components/NavBar';

export default function FlowHubHero() {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 overflow-hidden">
      <NavBar />
      {/* Hero Section */}
      <div className="relative px-8 py-20 min-h-screen flex items-center justify-center">
        <div className="relative z-10 text-center">
          {/* Graffiti Style Heading with Amoeba Shadows */}
          <h1 className="text-8xl md:text-9xl font-black leading-none transform -rotate-2">
            <div className="relative inline-block">
              <span 
                className="text-yellow-400 font-black tracking-tight"
                style={{
                  filter: 'drop-shadow(2px 8px 0px #000) drop-shadow(-3px 4px 0px #000) drop-shadow(7px -2px 0px #000) drop-shadow(-1px -5px 0px #000) drop-shadow(9px 3px 0px #000)'
                }}
              >
                YOUR
              </span>
            </div>
            <br />
            <div className="relative inline-block transform rotate-1">
              <span 
                className="text-cyan-400 font-black tracking-tight"
                style={{
                  filter: 'drop-shadow(-4px 6px 0px #333) drop-shadow(8px 2px 0px #333) drop-shadow(1px -7px 0px #333) drop-shadow(-6px -3px 0px #333) drop-shadow(5px 9px 0px #333) drop-shadow(-2px 1px 0px #333)'
                }}
              >
                EVERYTHING
              </span>
            </div>
            <br />
            <div className="relative inline-block transform -rotate-1">
              <span 
                className="text-pink-400 font-black tracking-tight"
                style={{
                  filter: 'drop-shadow(6px 4px 0px #000) drop-shadow(-5px 7px 0px #000) drop-shadow(3px -6px 0px #000) drop-shadow(-8px 1px 0px #000) drop-shadow(1px 10px 0px #000) drop-shadow(9px -4px 0px #000) drop-shadow(-2px -8px 0px #000)'
                }}
              >
                DASHBOARD
              </span>
            </div>
          </h1>
          <div className="mt-12 flex justify-center">
            <button 
                className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-bold rounded-full hover:shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center space-x-2"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <span>Get Started</span>
                <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}/>
            </button>
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-pink-500/10 pointer-events-none" />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center">
        {/* Gradient Overlay for Footer */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-pink-500/10 pointer-events-none -z-10" />
         {/* Faded Circles */}
        <p className="text-gray-600 text-sm">© 2025 LisN. All rights reserved.</p>
      </footer>
    </div>
  );
}