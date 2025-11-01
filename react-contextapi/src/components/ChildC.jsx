import React from 'react'
import { useContext } from 'react';
import {usercontext} from '../App' 
const ChildC = () => {
    const user=useContext(usercontext);
  return (
    <div>
     data: {user.name}
    </div>
  )
}

export default ChildC;