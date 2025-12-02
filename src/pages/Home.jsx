import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsSection from '../components/StatsSection'
import WorkSteps from '../components/WorkSteps'
import Feotures from '../components/Feotures'

const Home = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      <StatsSection/>
      <WorkSteps/>
      <Feotures/>
    </>
  )
}

export default Home
