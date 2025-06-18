import React from 'react'
import Hero from './component/Hero'
import Contact from './component/Contact'
import WhatWeDo from './component/WhatWeDo'
import About from './component/About'
import MissionAndValues from './component/MissiionAndValues'
import OutsourcedServices from './component/OutsourcedServices'
import Testimonial from './component/Testimonial'
import HowItWorks from './component/HowItWork'
import SubCompanies from './component/SubCompanies'
import DirectorsSection from './component/DirectorsSection'
import WhyChooseMoryn from './component/WhyChooseMoryn'




const page = () => {
  return (
    <div>
      <Hero/>
      <WhatWeDo/>
      <WhyChooseMoryn/>
      <About/>
      <MissionAndValues/>
      <OutsourcedServices/>
      <HowItWorks/>
      <Testimonial/>
      <DirectorsSection/>
      <SubCompanies/>
      <Contact/>
     
      
    </div>
  )
}

export default page
