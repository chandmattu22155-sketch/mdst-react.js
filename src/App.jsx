import React from 'react'

import Navbar from './components/Navbar'
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'
import About from './components/About'
import Tags from './components/Tags'


function App() {


  return (
    <>
      <Navbar />
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Tags />
      <Footer />

    </>
  )
}

export default App
