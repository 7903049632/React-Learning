import React, { useContext } from 'react'
import { subjectcontext } from './Contextdata'

const Subject = () => {
    const subject=useContext(subjectcontext)
  return (
    <div style={{backgroundColor:'pink',padding:10}}>
      <h1>subject is:{subject}</h1>
    </div>
  )
}

export default Subject
