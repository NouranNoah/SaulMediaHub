import React from 'react'
import Hero from '../Components/Hero/Hero'
import About from '../Components/About/About'
import WhyChoose from '../Components/WhyChoose/WhyChoose'
import OurServices from '../Components/OurServices/OurServices'
import OnlinePresence from '../Components/OnlinePresence/OnlinePresence'
import Newsupdates from '../Components/news&updates/Newsupdates'

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <WhyChoose />
      <OurServices />
      <OnlinePresence />
      <Newsupdates /> 
    </div>
  )
}
