import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import View from './components/View'
import './App.css'

function App() {
  return (
    <Router>
      <div className='app-container'>
        <Navbar />
        <Routes>
          <Route path='/' element={<Hero />} />
          <Route path='/view' element={<View />} />
          {/* <Route path='/modify' element={<Modify />} /> */}
        </Routes>
      </div>
    </Router>
  )
}

export default App
