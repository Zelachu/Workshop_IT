import React from 'react'
import Navbar from './pages/components/Navbar'
import Footer from './pages/components/Footer'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import HomePage from './pages/home/Home'
import SignUpPage from './pages/sign_up/SignUp'
import LogInPage from './pages/log_in/LogIn'
import SearchPage from './pages/search/SearchPage'
import ProfilePage from  './pages/profile/Profile'
import ProtectedRoute from "./context/ProtectedRoute"

function App() {
  const [count, setCount] = useState(0)

  return(
    <BrowserRouter>
      <div className="container">
          <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LogInPage />} />
          <Route path="/search" element={<ProtectedRoute><SearchPage /></ProtectedRoute>}/>
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}></Route>
        </Routes>
      </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App
