import React from 'react'

const Adduser = ({setuser}) => {
  return (
    <div>
      <h1>add user</h1>
      <input type="text" placeholder='enter username' onChange={(event)=>setuser(event.target.value)}/>
      <hr />
    </div>
  )
}

export default Adduser;
