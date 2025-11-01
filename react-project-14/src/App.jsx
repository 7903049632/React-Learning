import { useState } from "react";
import College from "./College";
import { subjectcontext } from "./Contextdata";
function App(){
  const[subject,setsubject]=useState("");
  return(

    <div style={{backgroundColor:'yellow',padding:10}}>
<subjectcontext.Provider value={subject}>

  <select value={subject} onChange={(event)=>setsubject(event.target.value)}>
    <option value="">select subject</option>
    <option value="maths">maths</option>
        <option value="sciemce">sciemce</option>
            <option value="history">history</option>
                <option value="physics">physics</option>
  </select>
  <h1>context api</h1>
  <button onClick={()=>setsubject("")}>clear subject</button>
<College />
</subjectcontext.Provider>
    </div>
  )
}
export default App;