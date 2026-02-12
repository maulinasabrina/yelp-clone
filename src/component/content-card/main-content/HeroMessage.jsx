import React from "react";
import { profile } from "../../../data/profile_data";

export default function HeroMessage() {
  return (
    <div className="relative bg-linear-to-b from-[#fff8dc] to-[#f3e7c5] border border-yellow-400 rounded-xl p-6 shadow-sm overflow-hidden">
      
      {/* Content */}
    
          <div className="relative flex flex-col  items-start z-10">
            <h2 className="text-start text-2xl font-bold text-red-600 mb-3 leading-snug">
              {profile.title}
            </h2>
            

            <p className="text-start text-gray-700 mb-5 text-lg leading-relaxed max-w-2xl">
              {profile.description}
            </p>

            <button className="bg-linear-to-b from-red-500 to-red-700 
                              hover:from-red-600 hover:to-red-800
                              text-white font-semibold 
                              px-5 py-2 rounded 
                              shadow border border-red-800">
              {profile.cta}
            </button>
          </div>
     
      {/* Optional Yelp-style watermark circle */}
      <div className="absolute right-0 bottom-0 w-48 h-48 opacity-10">
        <div className="w-full h-full bg-yellow-500 rounded-full"></div>
      </div>

    </div>
  );
}
