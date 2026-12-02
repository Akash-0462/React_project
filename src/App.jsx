import react from 'react';
import {Routes, Route} from 'react-router-dom'
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import Course from './components/Course.jsx';
import Signup from './components/Signup.jsx';
function app(){
  const name = 10;
  console.log(name);
  return(
    //<Home/>
    //<Login/>
    //<Course/>
      <Routes>
        <Route path="/" element={<Home number={name} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/course" element={<Course />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
  
  )
}export default app;