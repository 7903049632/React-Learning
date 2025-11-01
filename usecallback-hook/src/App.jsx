import React, { useState } from 'react'
import Childcomponent from './components/Childcomponent';

const App = () => {
  const[count,setcount]=useState(0);
  const handleclick=()=>{
    setcount(count+1);
  }
  return (
    <div>
      <div>
        count:{count}
      </div>
      <br />
      <div>
        <button onClick={handleclick}>Increment</button>
      </div>
      <br />
      <div>
        <Childcomponent buttonname="clickme" fun={handleclick}/>
      </div>
    </div>
  )
}

export default App
