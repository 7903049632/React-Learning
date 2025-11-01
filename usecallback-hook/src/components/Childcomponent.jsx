import React from 'react'

const Childcomponent = React.memo(
    ({buttonname,fun}) => {
    console.log("child component go renrendered")
  return (
    <div>
      <button onClick={fun}>{buttonname}</button>
    </div>
  )
}

);
export default Childcomponent
