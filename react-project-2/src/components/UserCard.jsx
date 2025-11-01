import React from 'react'
import nikita from '../assets/nikita.jpg'
import "./UserCard.css"
const UserCard = () => {
  return (
    <div className='user-container'>
      <p id='title'>Nikita saha</p>
      <img id='user-img'src={nikita} alt="nikita" />
      <p id='user-desc'>Description of Nikita Saha</p>
    </div>
  )
}

export default UserCard
