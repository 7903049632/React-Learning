import React, { useState,useMemo } from 'react'
import './App.css'
const App = () => {

const[count,setcount]=useState(0);
const[input,setinput]=useState(0);

  function expensivetask(num){
    console.log("inside expensive task");
    for(let i=0;i<=100000000;i++)
    return num*2;
  }

  let doublevalue=useMemo(()=>expensivetask(input),[input]);
  return (
    <div>
      
<button onClick={()=>setcount(count+1)}>
  increment
</button>

<div>
  count:{count}
</div>

<input  type='number'
placeholder='entername'
value={input}
onChange={(e)=>setinput(e.target.value)}/>

<div>
 double: {doublevalue}
</div>

    </div>
  )
}

export default App
