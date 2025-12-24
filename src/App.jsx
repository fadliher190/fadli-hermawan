import { useState } from 'react'
import './App.css'
import HeroSection from './components/hero-section'
import AboutSection from './components/about-section'
import SkillSection from './components/skill-section'

function App() {
  return (
    <div className="w-full flex flex-col">
      <HeroSection />
      <AboutSection />
      <SkillSection />
    </div>
  )
}

export default App
