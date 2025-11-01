import React from 'react'

const Childcomponent =React.memo( ({buttonname,fun}) => {
    console.log("child componnet got rendered again")
  return (
    <div>
    <button onClick={fun}>{buttonname}</button>
    </div>
  )
})

export default Childcomponent
