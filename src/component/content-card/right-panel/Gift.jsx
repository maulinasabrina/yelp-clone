import React from 'react'
import { sidebar } from '../../../data/rightBar_data'

export default function Gift() {
  return (
       <div className="bg-white mx-4 pb-5 border-b border-gray-300 text-sm">
           <h3 className="text-lg font-bold text-red-600 mb-4 text-start">
            Gift Idea
          </h3>

          <div className="space-y-4">

            {sidebar.find(item => item.category === "gifts")?.gifts.map((item, index) => (   
              <div
                key={index}
                className="flex items-center border border-gray-300 p-3"
              >

                {/* Thumbnail box */}
                <div className="w-16 h-12 border border-gray-300 mr-4 shrink-0"></div>

                {/* Text */}
                <div className="text-sm">
                  {item}
                </div>

              </div>
            ))}

          </div>
        </div>

  )
}
