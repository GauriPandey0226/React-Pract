import React from 'react'
import UserContext from '../Context/UserContext'

function Profile() {
    const {user} = React.useContext(UserContext)
    if(!user) return <h1>Please login to view your profile</h1>
    
  return (
    <div>Welcome 
        {user.username} to your profile page
        <br />
        {user.password}is your password.
    </div>
  )
}

export default Profile