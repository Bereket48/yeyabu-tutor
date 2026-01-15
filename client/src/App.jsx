import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import NotAvailable from './pages/NotAvailable/NotAvailable'
import Read from './pages/Read/Read';
import Chat from './pages/Chat/Chat';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/read" element={<Read />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="*" element={<NotAvailable />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
