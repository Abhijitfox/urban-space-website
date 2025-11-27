import { useEffect, useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import WhatWeDo from './components/WhatWeDo'

function App() {
  return (
    <>
    <Navbar/>
    <HeroSlider/>
    <WhatWeDo/>
    </>
  )
}

export default App
