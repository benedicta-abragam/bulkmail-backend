import { useState } from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"


function App() {
 
  const [uname, setuname] = useState("")
    const [upass, setupass] = useState("")

    const navigate = useNavigate()

function handleuname(evt){
 
  setuname(evt.target.value)

}

function handlupass(evt){
  setupass(evt.target.value)
}

function check(){
  let logindetails = axios.get(`http://localhost:3000/login?username=${uname}&password=${upass}`)
 
  logindetails.then(function(data){
    if(data.data == true){
      navigate("/success")
    }
    else{
      navigate("/failed")
    }
   })
}
  return (
   <div>
      <input onChange ={handleuname}type="text" name="username"/>
      <input  onChange={handlupass}type="text" name='password' />
      <button onClick={check}>login</button>
   </div>
  )
}

export default App
