import React, { useCallback, useState } from 'react'
import Childcomponent from './Childcomponent';

const App = () => {
  const[count,setcount]=useState(0);
  

  const handleclick=useCallback(()=>{
    setcount(count+1);
  },[count]);
  return (
    <div>
      <div>count:{count}</div><br />
      <br />
      <div>
        <button onClick={handleclick}>Increement</button>
        <br />
        </div>
        <br />
        <div>
          <Childcomponent buttonname="clickme" fun={handleclick}/>
        </div>
        <br />
    </div>
  )
}

export default App
