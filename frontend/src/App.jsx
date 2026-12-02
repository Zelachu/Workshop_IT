import React from 'react'
import Navbar from './pages/components/Navbar'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import HomePage from './pages/home/Home'

function App() {
  const [count, setCount] = useState(0)

  return(
    <BrowserRouter>
      <div className="container">
          <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      </div>
    </BrowserRouter>
  );
}

export default App
