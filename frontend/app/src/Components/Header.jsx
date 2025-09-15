import React from 'react'
import { Link } from 'react-router-dom'
import Login from './Login';
import Register from './Register';
import {useEffect,useState} from 'react';
import {toast} from 'react-toastify';
import { useContext } from 'react';
import { UserContext } from './UserContext';

const Header = () => {
    const {setUserInfo,userInfo}=useContext(UserContext);
    useEffect(()=>{
        fetch('http://localhost:8000/profile',{
            credentials:'include',
        }).then(res=>{
            res.json().then(userInfo=>{
            setUserInfo(userInfo);
            })
        })
    },[])

    function handleLogout()
    {
        fetch('http://localhost:8000/logout',{
            credentials:'include',
            method:'POST',
        })
        setUserInfo(null);
        toast.success("Logged Out");
    }

    const username=userInfo?.username;
  return (
    <div>
       <header>
        <Link to="/">MyBlog</Link>
        <nav>
            {username && (
                <>
                <Link to="/create">Create new Post</Link>
                <Link onClick={handleLogout}>Logout</Link>
                </>
            )}
            {!username && (
                <>
                <Link to="./Login">Login</Link>
                <Link to="./Register">Register</Link>
                </>
            )}
         
        </nav>
      </header>
    </div>
  )
}

export default Header
