import React from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
function Home({number}) {
    const name = "Learn Coding";
  return (
    <>
    <Navbar/>
    <div>Welcome to Gavali Family{name}</div>
    <h1>{number}</h1>
    <Footer/>
    </>
  )
}

export default Home