import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Ultrasonic from './ultra/Ultrasonic.jsx';
import UltraInfo from './ultra/UltraInfo.jsx';
import './index.css';


function App() {
    return(
<>
  <BrowserRouter>
  <Navbar/>
      <Routes >
        <Route path="/" element={<h2>Welcome to My Sensor App <br/> <Header/></h2>} />
        <Route path="/ultraInfo" element={<UltraInfo />} />
        <Route path="/ultrasonic" element={<Ultrasonic />} />
      </Routes>
  </BrowserRouter>
</>
  );
}

export default App
