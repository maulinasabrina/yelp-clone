import React from 'react'
import Thoughts from './content-card/right-panel/Thoughts'
import Song from './content-card/right-panel/Song'
import WeeklyTop from './content-card/right-panel/WeeklyTop'
import Place from './content-card/right-panel/Place'
import Gift from './content-card/right-panel/Gift'

export default function RightColumn() {
  return (
     <div className="w-1/3 space-y-6 border-l border-gray-300">

        {/* THOUGHT */}
        <Thoughts/>

        {/* SONG */}
        <Song/>

        {/* WEEKLY TOP */}
        <WeeklyTop/>
       
        {/* PLACE */}
        <Place/>
          
        {/* GIFT */}
        <Gift/>

    </div>
  )
}
