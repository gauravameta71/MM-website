import React from 'react'
import Hero from './component/Hero'
import Contact from './component/Contact'
import WhatWeDo from './component/WhatWeDo'
import About from './component/About'
import MissionAndValues from './component/MissiionAndValues'
import OutsourcedServices from './component/OutsourcedServices'
import Testimonial from './component/Testimonial'
import HowItWorks from './component/HowItWork'
// import Footer from './component/Footer'
import HiringBanner from './component/Hiring'
import SubCompanies from './component/SubCompanies'
import DirectorsSection from './component/DirectorsSection'




const page = () => {
  return (
    <div>
      <Hero/>
      <WhatWeDo/>
      <About/>
      <MissionAndValues/>
      <OutsourcedServices/>
      <HowItWorks/>
      <Testimonial/>
      <DirectorsSection/>
      <SubCompanies/>
      <Contact/>
   
      <HiringBanner/>
     
      
    </div>
  )
}

export default page
