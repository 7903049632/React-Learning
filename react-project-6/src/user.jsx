import Student from "./Student";

function College({college}){
    return(
        <div style={{backgroundColor:"#ccc",padding:"20px",
            borderBottom:"3px solid #000",
            margin:"20px",
            borderRadius:"10px"
        
        }}>
            <h1>Name:{college.name}</h1>
<ul>

  <li>City:{college.city}</li>
  <li>website:{college.website}</li>

</ul>
<li>
    <Student student={college} />
</li>
        </div>
    )
}
export default College;