import React from 'react'
import { Button } from './components/ui/button'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeatureSection from './components/FeatureSection'
import StepsSection from './components/StepsSection'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <FeatureSection/>
      <StepsSection/>
    </div>
  )
}

export default App
