import React from 'react'
import { project } from '../../../data/project_data'

export default function ProjectBuild() {
  return (
    <>
        <h2 className="text-xl text-start font-bold text-red-600 mb-3">
          Project I Built
        </h2>

        <div className="bg-white w-full">

            <div className="p-6 flex gap-6">

              {project.map((item, index) => (
                <div key={index} className="w-full border  border-gray-300">
                  <div className="h-28 bg-gray-200 border border-gray-300 mb-2"></div>
                  <p className="font-bold text-blue-700 text-sm">
                    {item.title}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {item.confidence} stars • {item.category} project
                  </p>
                </div>
              ))}

            </div>
          </div>
    </>
  )
}
