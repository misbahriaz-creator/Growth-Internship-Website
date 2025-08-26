import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landingpage from './Components/Landingpage/Landingpage';
import './App.css'
export default function App() {
  return (
    <div>
<BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />}>
          
        </Route>
      </Routes>
    </BrowserRouter>
      
    </div>
  )
}
