import { useState } from "react";

function App(){
  
  const[name,setName]=useState("");
  const[password,setPassword]=useState("");
  const[email,setEmail]=useState("");
  return(
 <div>

<h1>controlled components</h1>
<form action="" method="get">

<input type="text" value={name} placeholder="enter name"  onChange={(event)=>{setName(event.target.value)}}/>
<br />
<br />


<input type="password" value={password} placeholder="enter password" onChange={(event)=>setPassword(event.target.value)}/>
<br />
<br />
<input type="text" value={email} placeholder="enter email" onChange={(event)=>setEmail(event.target.value)}/>

<br />
<br />
<button>Submit</button>
<button onClick={()=>{setEmail("");setName("");setPassword("")}}>clear</button>
<br />
<h2>{name}</h2>
<h2>{password}</h2>
<h2>{email}</h2>







</form>







    </div>
  )
}
export default App;