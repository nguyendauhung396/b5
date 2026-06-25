import { useState } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Header from "../layouts/Header";
import './App.css'
import Doctor from '../component/Doctor';
import Patien from '../component/Patien';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route element={<Header/>}>
      <Route path="/" element={<Patien />} />
      <Route  path='/doctor'  element={<Doctor />} />
      <Route  path='/patien'  element={<Patien />} />
      </Route>
    </Routes>

  );
}

export default App
