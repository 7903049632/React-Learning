import { useState } from "react";

function App(){
  const[gender,setGender]=useState("male");
  const[city,setCity]=useState("delhi");
  return(
    <div>
<h1>Radio Buttons</h1>
<h1>select gender</h1>
<input type="radio" name="gender" id="male" onChange={(event)=>setGender(event.target.value)} value={"male"} checked={gender=="male"}/>
<label htmlFor="male">MALE</label>
<input type="radio" name="gender" id="female" onChange={(event)=>setGender(event.target.value)} value={"female"} checked={gender=="female"}/>
<label htmlFor="female">FEMALE</label>
<h2>Selectedgender:{gender}</h2>
<br />
<br />
<h2>select city</h2>

<select onChange={(event)=>setCity(event.target.value)}  defaultValue={"delhi"}>
  <option value="noida">Noida</option>
  <option value="gurgaon">Gurgaon</option>
  <option value="delhi">Delhi</option>
</select>
<h2>selected city:{city}</h2>
    </div>
  )
}
export default App;