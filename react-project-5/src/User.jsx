import React from 'react'

const User = ({user}) => {
  return (
    <div style={{border:"2px solid black",margin:"5px", width:"400px"}}>
      <h3 style={{color:"purple"}}>Name:{user.name}</h3>
<h3 style={{color:"purple"}}>Age:{user.age}</h3>
<h3 style={{color:"purple"}}>Email:{user.email}</h3>
<h3 style={{color:"purple"}}>Id:{user.id}</h3>

    </div>
  )
}

export default User
