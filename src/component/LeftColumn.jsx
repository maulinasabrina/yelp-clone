import React from 'react'
import HeroMessage from './content-card/main-content/HeroMessage'
import LifeBucket from './content-card/main-content/LifeBucket'
import RecentActivity from './content-card/main-content/RecentActivity'
import ProjectBuild from './content-card/main-content/ProjectBuild'

export default function LeftColumn() {
  return (
        <div className="w-2/3 space-y-6">

          {/* HERO */}
          <HeroMessage/>
         
          {/* LIFE BUCKET */}
          <LifeBucket/>

          {/* RECENT ACTIVITY */}
          <RecentActivity/>
         
          {/* PROJECT BUILT */}
          <ProjectBuild/>
       

        </div>
  )
}
