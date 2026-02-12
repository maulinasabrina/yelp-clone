import  { useState } from "react";
import { life_bucket_category } from "../../../data/life_bucket";
import { getCategoryData } from "../../../helper/life_bucket_helper";





export default function LifeBucket() {
  
  const [activeCategory, setActiveCategory] = useState("learning");

  return (
    <div className="">

      {/* SECTION TITLE */}
      <h2 className="text-xl text-start font-bold text-red-600 mb-3">
        Life Buckets
      </h2>

      <div className="bg-white border border-gray-300 ">

        <div className="flex">

          {/* LEFT SIDEBAR */}
          <div className="w-1/3 bg-linear-to-b from-gray-100 to-gray-200 text-sm">

            {life_bucket_category.map((cat,index) => (
              <div
                key={index}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-3 border border-gray-300 cursor-pointer
                  ${
                    activeCategory === cat.key
                      ? "bg-white font-bold border-b border-white"
                      : "hover:bg-gray-100"
                  }`}
              >
                {cat.label}
              </div>
            ))}

          </div>


          {/* RIGHT CONTENT */}
          <div className="w-full p-6 text-sm text-start">

            {getCategoryData(activeCategory).map((item, index) => (
              <div key={item.id} className="flex border-b border-gray-200 pb-6 mb-6">

                <div className="w-28 h-28 bg-gray-200 border border-gray-300 mr-6"></div>

                <div className="flex-1">
                  <h4 className="text-lg font-bold text-[#5a69b0] mb-1">
                    {index + 1}. {item.title}
                  </h4>

                  <p className="text-xs text-gray-500 mb-2">
                    {new Date(item.created_at).toLocaleDateString()}
                  </p>

                  <p className="text-gray-600 leading-relaxed">
                    {item.content}
                  </p>
                </div>

              </div>
            ))}

          </div>


        </div>
      </div>
    </div>
  );
}
