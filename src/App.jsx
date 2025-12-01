import './App.css'
import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import WhatWeDo from './components/WhatWeDo'
import OurStory from './components/OurStory'
import OurMilestones from './components/OurMilestones'
import Footer from './components/Footer'

import { Routes, Route } from 'react-router-dom'
import Board from './pages/Board'
import About from './pages/About'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <HeroSlider />
            <WhatWeDo />
            <OurStory />
            <OurMilestones />
          </>
        } />

        <Route path="/board" element={<Board />} />
        <Route path="/about" element={<About />} />

      </Routes>
                  <Footer />

    </>
  );
}

export default App;
