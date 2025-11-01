import { useEffect, useState } from "react";

function App(){

const[counter,SetCounter]=useState(0);
const [data,setData]=useState(0);

useEffect(()=>{
CounterFunction();
},[data,counter])

function CounterFunction(){
    console.log("counter function called ",counter);
}





//   function callOnce(){
//     console.log("call once function called");
//   }
  
  
  return(
<div>

<h1>Useeffect hooks</h1>
<button onClick={()=>SetCounter(counter+1)}>Counter{counter}</button>
<button onClick={()=>setData(data+1)}>DATA{data}</button>

</div>
    )
}
export default App;