import React from 'react'
import { Button } from './components/ui/button'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeatureSection from './components/FeatureSection'
import StepsSection from './components/StepsSection'

import { BrowserRouter, Routes } from 'react-router-dom'
import CollgeCardPage from './components/CollgeCardPage'


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Hero />
        <FeatureSection />
        <StepsSection />
        <CollgeCardPage/>

      </BrowserRouter>
    </div>
  )
}

export default App
