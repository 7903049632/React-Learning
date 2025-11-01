import { useState } from "react"

const Counter=()=>{
const[count,setCount]=useState(0);
const [rcount,setr]=useState(16);
    return(
<div>

    <h1>Counter:{count}</h1>

    <br />

    <h1>Rcounter:{rcount}</h1>

    <button onClick={()=>{
setCount(count+1);
    }}>update counter</button>

    <button onClick={()=>{
        setr(rcount-1);
    }}>reverse count</button>
</div>

    )
}
export default Counter;