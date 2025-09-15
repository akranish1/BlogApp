import React from 'react'
import {useState} from "react"
import { toast } from "react-toastify";

const Register = () => {
    const [username, setUsername]=useState('');
    const [password,setPassword]=useState('');
    async function handleSubmit(e)
    {
        e.preventDefault();
            const res=await fetch('http://localhost:8000/register',{
            method:'POST',
            body:JSON.stringify({username,password}),
            headers:{'Content-Type':'application/json'},
        })
      if (!res.ok) {
        toast.error("Registration failed");
      } else {
        toast.success("User registered successfully!");
      }
       
    }
    return (
        <form className='register' onSubmit={handleSubmit}>
            <h1>Register</h1>
            <input type='text' placeholder='username' value={username} onChange={ e=>setUsername(e.target.value)}/>

            <input type='password' placeholder='password' value={password} onChange={e=> setPassword(e.target.value)}/>
            <button >Register</button>
        </form>

    )
}

export default Register
