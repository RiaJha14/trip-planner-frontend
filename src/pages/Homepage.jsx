import React from 'react'
import Navbar from '../Components/common/Navbar'
import Hero from '../Components/homeComponents/Hero'
import Features from '../Components/homeComponents/Features'
import AboutSection from '../Components/homeComponents/AboutSection'
import ContactSection from '../Components/homeComponents/ContactSection'
import TestimonialSection from '../Components/homeComponents/TestimonialSection'
import FooterSection from '../Components/homeComponents/FooterSection'

const Homepage = () => {
  return (

    <>
      <Navbar />
<Hero/>
<Features/>
<AboutSection/>
<ContactSection/>
<TestimonialSection/>
<FooterSection/>
    </>

    
  )
}

export default Homepage