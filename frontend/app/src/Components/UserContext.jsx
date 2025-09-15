import React from 'react'
import { useState } from 'react';
import { Children } from 'react';
import { createContext } from 'react'

export const UserContext=createContext({});

export function UserContextProvider({children}){
    const [userInfo,setUserInfo]=useState({});
    return (
        <UserContext.Provider value={{userInfo,setUserInfo}}>
            {children}
        </UserContext.Provider>
        
        )
}