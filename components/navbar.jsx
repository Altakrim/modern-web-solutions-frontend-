import Image from "next/image";

import logo from "../public/logo.png";
import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between border-b border-gray-200"> 
        {/* Theme Toggle Button - Left */}
        <button className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 font-medium text-gray-700 transition-colors duration-200">
          🌙 Dark
        </button>

        {/* Logo - Center */}
        <div className="flex-shrink-0 absolute left-1/2 transform -translate-x-1/2">
          <Image 
            className="w-auto h-auto hover:scale-105 transition-transform duration-300" 
            src={logo} 
            width={100} 
            height={100} 
            alt="logo" 
          />
        </div>

        {/* Sign/Register Button - Right */}
        <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200">
          Register
        </button>
      </div>

      {/* Navigation Links */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-8 py-3">
          <Link 
            href="/" 
            className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-600"
          >
            Home
          </Link>
          <Link 
            href="/" 
            className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-600"
          >
            About
          </Link>
          <Link 
            href="/" 
            className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-600"
          >
            Services
          </Link>
        </div>
      </div>
    </nav>
  )
}
