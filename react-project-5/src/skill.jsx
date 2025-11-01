import { useState } from "react";

function Skill(){
    const[skills,setSkills]=useState([]);

    const handleSkills=(event)=>{
        console.log(event.target.value,event.target.checked);

        if(event.target.checked){
            setSkills([...skills,event.target.value]);
        }
        else{
            setSkills([...skills.filter((item)=>item!=event.target.value)])
        }
    }
    return(
        <div>

<h2>Select your Skills</h2>
<input type="checkbox" id="php" value="php" onChange={handleSkills}/>
<label htmlFor="php">PHP</label>

<br /><br />

<input type="checkbox" onChange={handleSkills} id="js" value="js"/>
<label htmlFor="js">JS</label>

<br />
<br />

<input type="checkbox" onChange={handleSkills} id="node" value="node"/>
<label htmlFor="node">Node</label>

<br /><br />
<input type="checkbox" id="java" value="java" onChange={handleSkills}/>
<label htmlFor="java">JAVA</label>

<h1>{skills.toString()}</h1>




        </div>
    )
}
export default Skill