import { useState } from "react";





function Counter(){
    const [count,setC]= useState(0);
    const [rcount,setrc]=useState(100);

    return(
<div>
<h1>Counter:{count}</h1>

<h1>rCounter:{rcount}</h1>

<button onClick={()=>{
    setC(count+1)
}}>updatecounter</button>

 <button onClick={()=>{
    setrc(rcount-1);
 }}>
Reverse counter

 </button>

</div>

    )
}
export default Counter;