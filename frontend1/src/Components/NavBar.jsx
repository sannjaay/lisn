import React from 'react'
import { ChevronRight, Zap, Calendar, CheckSquare, Code, PlusCircle } from 'lucide-react';
function NavBar() {
  return (
    <div>
      <nav className="flex justify-between items-center px-8 py-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center transform rotate-12 shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            LisN
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="px-6 py-2 text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200">
            Login
          </button>
          <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200">
            Sign Up
          </button>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-pink-500/10 pointer-events-none -z-10" />
      </nav>
    </div>
  )
}

export default NavBar
