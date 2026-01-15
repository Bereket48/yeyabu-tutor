import React, { useEffect } from 'react'
import Header from '../../components/Header'
import Hero from '../../components/Hero'
import DetailSection from '../../components/DetailSection'
import Footer from '../../components/Footer'

function Home() {
  useEffect(() => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}, [])

  return (
    <>
      <Header />
      <Hero />
      <DetailSection />
      <Footer />
    </>
  )
}

export default Home
