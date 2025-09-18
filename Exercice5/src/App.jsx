import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { NavLink, Route, Routes } from "react-router-dom";
import './App.css'
import Home from './page/Home';
import Exercice1 from './page/Exercice1.JSX';
import Exercice2 from './page/Exercice2';


function App() {
  return (
    <>
    <div>
      <nav>
        <NavLink to="/">Accueil </NavLink>
        <NavLink to="/ex1">Exercice 1 </NavLink>
        <NavLink to="/ex2">Exercice 2 </NavLink>
        <NavLink to="/ex3">Exercice 3 vrai </NavLink>
      </nav>

      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/ex1' element={<Exercice1/>}></Route>
        <Route path='/ex2' element={<Exercice2/>}></Route>
        <Route path='/ex2' element={<Exercice2/>}></Route>
      </Routes>
    </div>
    </>
  )
}

export default App
