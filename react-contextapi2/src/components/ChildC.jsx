import React from 'react'
import { themecontext } from '../App'
import { useContext } from 'react';
import { usercontext } from '../App';
const ChildC = () => {
             const {theme,setTheme}=useContext(themecontext);
const user=useContext(usercontext);
             const themechange=()=>{
if(theme=='light')
    setTheme('dark')
else
    setTheme('light')
             }

  return (
 
    <div>
    <button onClick={themechange}>changetheme</button>
    data:{user.name}
    </div>
  )
}

export default ChildC
