import { useState } from "react";

function App(){
  const [val,setVal]=useState("Nikita");
  return(
    <div>
<h1>Input field set</h1>
<input type="text"  value={val} placeholder="Enter Name" onChange={(event)=>setVal(event.target.value)}/>
<h1>{val}</h1>
<button onClick={()=>setVal("")}>Clear</button>
    </div>
  )
}
export default App;