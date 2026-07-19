import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import Invitation from '../components/Invitation/Invitation'
import Footer from '../components/Footer/Footer'

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <Hero />
      <Invitation />
      <Footer />
    </div>
  )
}
