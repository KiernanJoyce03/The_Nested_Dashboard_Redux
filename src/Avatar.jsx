import React from 'react'
import { useSelector } from 'react-redux'
import './Avatar.css'

function Avatar() {
  const user = useSelector((state) => state.user);
 

  return <img className="avatar" src={user.profileImage} alt={user.name} />;
}



export default Avatar


