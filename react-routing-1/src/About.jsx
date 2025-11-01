import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

const navigate=useNavigate();

function handleclick(){
    navigate("/dashboard");
}


  return (
    <div>
        
      <h1>About page</h1>
      <button onClick={handleclick}>
        move to dashboard

      </button>
    </div>
  )
}

export default About
