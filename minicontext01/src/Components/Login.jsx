import React ,{useState,useContext} from 'react'
import UserContext from '../Context/UserContext'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const {setUser} = useContext(UserContext)
    const handleSubmit = (e) => {
        e.preventDefault()
        if(username && password){
            setUser({username,password})
            setUsername('')
            setPassword('')
        }else{
            alert('Please fill in all fields')
        }
    } 
  return (
    <div>
        <h1>Login</h1>
        <form>
            <input  
             type="text" 
             value={username} 
            onChange={(e)=> setUsername(e.target.value)}
            placeholder="Username" />

            <input 
            type="password"
             placeholder="Password"
             value={password}
             onChange={(e)=> setPassword(e.target.value)} />

            <button onClick={handleSubmit}>Submit</button>
        </form>

    </div>
  )
}

export default Login