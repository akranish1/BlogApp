import React from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Login from './Login';
import Register from './Register';
import {useEffect,useState} from 'react';
import {toast} from 'react-toastify';
import { useContext } from 'react';
import { UserContext } from './UserContext';

const Header = () => {
    const navigate = useNavigate();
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

    function handleLogout() {
  fetch("http://localhost:8000/logout", {
    credentials: "include",
    method: "POST",
  })
    .then(() => {
      setUserInfo(null);
      toast.success("Logged out successfully");
      navigate("/"); // 🔥 Redirects to home
    })
    .catch((err) => {
      console.error("Logout failed", err);
      toast.error("Logout failed");
    });
}

    const username=userInfo?.username;
  return (
    <div>
       <header>
        <Link className="logo" to="/">MyBlog</Link>
        <nav>
            {username && (
                <>
                <span>Hello, {username}</span>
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
