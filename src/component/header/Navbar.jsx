import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="w-full  border-b bg-[#fff8dc] border-gray-300">
      <div className="flex justify-between items-center max-w-6xl mx-auto">

        {/* Left Menu */} 
        <ul className="flex m-0 p-0 list-none text-sm font-semibold">
          
          <li className="bg-red-600 text-white px-5 py-3">
            <Link to="/" className="hover:underline">
              Welcome
            </Link>
          </li>

          <li className="px-5 py-3 text-gray-700 hover:bg-[#ffe3a2] cursor-pointer">
            <Link to="/about" className="hover:underline">
              About
            </Link>
          </li>

          <li className="px-5 py-3 text-gray-700 hover:bg-[#ffe3a2] cursor-pointer">
            Write a Review
          </li>

          <li className="px-5 py-3 text-gray-700 hover:bg-[#ffe3a2] cursor-pointer">
            Find Reviews
          </li>

          <li className="px-5 py-3 text-gray-700 hover:bg-[#ffe3a2] cursor-pointer">
            Find Friends
          </li>

          <li className="px-5 py-3 text-gray-700 hover:bg-[#ffe3a2] cursor-pointer">
            Messaging
          </li>

          <li className="px-5 py-3 text-gray-700 hover:bg-[#ffe3a2] cursor-pointer">
            Talk
          </li>

          <li className="px-5 py-3 text-gray-700 hover:bg-[#ffe3a2] cursor-pointer">
            Events
          </li>

        </ul>

        {/* Right Side */}
        <div className="text-sm font-semibold text-blue-600 hover:underline cursor-pointer">
          Member Search
        </div>

      </div>
    </div>
  );
}
