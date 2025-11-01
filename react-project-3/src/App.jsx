import { useState } from "react"
import Counter from "./counter";
function App(){
const[fruit,setFruit]=useState("grapes");

function handlefruit(){
  setFruit("banana");
}
  return(

    <div>
<h1>state</h1>
<h1>{fruit}</h1>
<button onClick={handlefruit}>changefruitname</button>
<Counter />

    </div>
  )
}
export default App