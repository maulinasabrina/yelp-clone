import React from "react";
import {sidebar} from "../../../data/rightBar_data";

export default function WeeklyTop() {
  const data = {
    Series: sidebar[1].weeklyTop.series,
    Songs: sidebar[1].weeklyTop.songs,
    Character: sidebar[1].weeklyTop.character
  };

  return (
    <div className="bg-white mx-4 pb-5 border-b border-gray-300 text-sm">

      <h3 className="text-lg font-bold text-red-600 mb-4 text-start">
        Weekly Top #3
      </h3>

      {Object.entries(data).map(([section, items]) => (
        <div key={section} className="mb-3 text-start">

          {/* Section Title */}
          <div className="border border-gray-300 px-3 py-1 font-semibold bg-gray-50">
            {section}
          </div>

          {/* Rows */}
          <div className="border border-t-0 border-gray-300">

            {items.map((item, index) => (
              <div
                key={index}
                className="flex border-t border-gray-300"
              >
                {/* Number Column */}
                <div className="w-10 text-center border-r border-gray-300 py-1">
                  {index + 1}
                </div>

                {/* Content Column */}
                <div className="flex-1 px-3 py-1">
                  {item}
                </div>
              </div>
            ))}

          </div>

        </div>
      ))}

    </div>
  );
}
