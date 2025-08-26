import React from 'react'
import Navbar from '../Navbar/Navbar'
import Herosection from '../Herosection/Herosection'
import Accordion from '../Accordion/Accordion'
import Manpic from '../Manpic/Manpic'
import Footer from '../Footer/Footer'

export default function Landingpage() {
  return (
    <div>
        <Navbar/>
        <Herosection/>
        <Manpic/>
        <Accordion/>
        <Footer/>
        
    </div>
  )
}
