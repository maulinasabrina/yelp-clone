import React from 'react'

export default function Thoughts() {
  return (
        <div className="bg-white mx-4 pb-5 border-b border-gray-300">
            <h3 className="text-lg text-start font-bold text-red-600 mb-3">
              Thought of the Day
            </h3>
            <div className='border py-5 px-3 border-gray-300 '>
                 <p className="italic mb-3">
                  "Unemployed, undeniably fabulous, and somehow still the main character — maybe the job market isn’t ignoring me, maybe it’s just intimidated."
                </p>

                <span className="text-gray-500 text-xs border border-gray-300 rounded-2xl py-1 px-3">
                  mood: hot
                </span>
            </div>
           
          </div>
  )
}
