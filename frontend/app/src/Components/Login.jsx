import React from 'react'
import{useState} from 'react'
import{toast} from 'react-toastify'
import {Navigate} from 'react-router-dom'
import { useContext } from 'react'
import { UserContext } from './UserContext'

const Login = () => {
    const[username,setUsername]=useState('');
    const[password,setPassword]=useState('');
    const[redirect, setRedirect]=useState(false);
    const{setUserInfo}=useContext(UserContext);
    async function handleSubmit(e){
        e.preventDefault();
        const res=await fetch('http://localhost:8000/login',{
            method:'POST',
            body:JSON.stringify({username,password}),
            headers:{'Content-Type':'application/json'},
            credentials:'include',
        })
        if(res.ok)
        {
            toast.success("Login Successfully")
            
            res.json().then(userInfo=>{
                setUserInfo(userInfo);
                setRedirect(true);
            })
        }
        else{
            toast.error("Login failed");
        }
    }
    if(redirect)
    {
        return <Navigate to={'/'} />;
    }
  return (
    <form className='login' onSubmit={handleSubmit}>
        <h1>Login</h1>
        <input type='text' placeholder='username' value={username} onChange={e=>setUsername(e.target.value)}/>
        <input type='password' placeholder='password'value={password} onChange={e=>setPassword(e.target.value)}/>
        <button >Login</button>
    </form>
  )
}

export default Login
