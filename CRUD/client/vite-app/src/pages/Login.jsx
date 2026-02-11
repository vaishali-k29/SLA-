import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"

function login() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const navigate = useNavigate()


const handleLogin = async (e)=>{
  e.preventDefault()

  const loginData={
  email: email,
  password: password
  }
  try{
   const res=  await axios.post('http://localhost:5000/auth/userLogin',loginData)
      if(res.status === 200){
        alert('Login sucess')
navigate('/profile')
      } 
          
  }catch(err){
    alert('404 error')
console.log(err)
  }
}

  return (
    <>
    <h2>Login</h2>
    <form onSubmit={handleLogin}>
      <input type="email" placeholder="Enter your email" value={email}  onChange={(e)=>setEmail(e.target.value)} /><br/>
      <input type="password" placeholder="Enter your password" value={password}  onChange={(e)=>setPassword(e.target.value)} /><br/>
      
      <button>Login Me</button>
    </form>
  
    </>
  )
}

export default login;