import React, { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';
import Header from './shared/Header';
import Footer from './shared/Footer';
import About from './components/About';
import Admin from './components/Admin';
import Create from './components/Create';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Update from './components/Update';
import { Routes, Route } from "react-router-dom";





function App() {
 
    const [user, setUser] = useState(() => {
      const newUser = localStorage.getItem("user")
    }
  
  )

  return (
    <>
    <Header  user={user} setUser={setUser} />
      
    <div className="App">

      <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/create" element={<Create />} />
          <Route path="/login" element={<Login user={user} setUser={setUser} />} />
          <Route path="/signup" element={<Signup user={user} setUser={setUser} />} />
          <Route path="/update" element={<Update />} />


        </Routes>
      <Footer />

      
      <Home />
      <About />
      <Admin />
      <Create />
      <Home />
      <Login user={user} setUser={setUser} />
      <Signup  user={user} setUser={setUser} />
       <Update />
     
     
    </div>

  <Footer />
    </>
  )
}

export default App
