import React from 'react'
import { useRef } from 'react'
const App = () => {

  const inputref=useRef(null);

const h1ref=useRef(null);

  const inputhandler=()=>{
    console.log(inputref);
    inputref.current.focus();
    inputref.current.style.color="red";
    inputref.current.placeholder="enter password";
  inputref.current.value="1234"}


  const togglehandler=()=>{
   if(inputref.current.style.display!='none'){
    inputref.current.style.display='none';
   }

   else{
        inputref.current.style.display='inline';
   }
  }




  const h1handler=()=>{
    h1ref.current.style.color="green"
  }
  
  return (
    <div>
      <h1> use ref</h1>



      <button onClick={togglehandler}>Toggle</button>
      <input ref={inputref}    type="text" placeholder='enter name' />

      <button onClick={inputhandler}>Fcous on input field </button>

      <h1  ref={h1ref}>hello world</h1>


      <button onClick={h1handler}>handler</button>
    </div>
  )
}

export default App
