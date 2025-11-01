import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate();
    function handleclick(){
    navigate('/about');}
  return (
    <div>
        <button onClick={handleclick}>
            move to about page
        </button>
      <h1>Home page</h1>
    </div>
  )
}

export default Home
