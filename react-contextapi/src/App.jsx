import React, { createContext, useState } from 'react'
import ChildA from './components/ChildA';

  const usercontext=createContext();
  
const App = () => {
  //create context
//child cis the consumer

const[user,setuser]=useState({
  name:"Nikita"
})


  return (
    <div>
      <usercontext.Provider value={user}>
        <ChildA />
        </usercontext.Provider>

    </div>
  )
}

export default App
export {usercontext}
