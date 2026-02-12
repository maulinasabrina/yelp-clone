import React from 'react'
import {blog} from '../../../data/blog_data'

export default function RecentActivity() {
  return (
    <>
        <h2 className="text-xl text-start font-bold text-red-600 mb-3">
          Recent Activity
        </h2>

        <div className="bg-white ">

            <div className=" text-start">

            {blog.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 py-2 border-b border-t border-gray-200"
              >

                {/* AVATAR / THUMB */}
                <div className="w-16 h-16 bg-gray-200 border border-gray-300 shrink-0"></div>

                {/* CONTENT */}
                <div className="flex-1">

                  {/* TOP ROW: TITLE + TIME */}
                  <div className="flex justify-between items-start">

                    <h4 className="text-lg font-bold text-blue-700">
                      {item.title}
                    </h4>

                    <span className="text-xs text-gray-500">
                      2 minutes ago
                    </span>

                  </div>

                  {/* CATEGORY BADGE */}
                  <div className="">
                    <span className="inline-block text-[10px] bg-gray-100 border border-gray-300 px-1 py-1">
                      {item.category}
                    </span>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-gray-700 leading-relaxed">
                    {item.content}
                  </p>

                </div>

              </div>
            ))}

          </div>

          </div>
   </>

  )
}
