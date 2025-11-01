import College from "./college"
import User from "./User"
import Student from "./Student"

function App(){


let userobj={
  name:"nikita saha",
  age:21,
  email:"nikitasaha0001@gamil.com"
}

let obj2={
  name:"shourya saha",
  age:17,
  email:"shouryasaha21@gmail.com"
}


let obj3={
  name:"kumkum saha",
  age:17,
  email:"kumkumsaha06@gmail.com"
}

let collegeNames=["lnct","tit","iit"];

  return(

    <div>
      <h1>props in react</h1>

<Student name="sam"/>

<College education={collegeNames} />

<User user={userobj} />
<User user={obj2} />
<User user={obj3} />



          </div>

  )
}

export default App