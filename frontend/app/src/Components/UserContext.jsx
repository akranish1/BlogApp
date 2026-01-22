import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext({});

export function UserContextProvider({ children }) {
  // `user` tracks authentication & profile fetch status
  const [user, setUser] = useState(undefined); // undefined = still loading
  const [userInfo, setUserInfo] = useState({}); // separate info object if used in other components

  useEffect(() => {
    let ignore = false;

    const fetchUser = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:8000"}/profile`,
          {
            credentials: "include",
            cache: "no-store", // ensures no stale cache
          }
        );

        if (!res.ok) throw new Error("Not authenticated");

        const data = await res.json();

        if (!ignore) {
          setUser(data);       // authentication & main profile
          setUserInfo(data);   // keep userInfo in sync if used separately
        }
      } catch (err) {
        if (!ignore) {
          setUser(null);       // user not logged in
          setUserInfo({});     // clear info
        }
        console.error("Profile fetch failed:", err.message);
      }
    };

    fetchUser();

    return () => {
      ignore = true; // cleanup in case component unmounts
    };
  }, []);

  // Provide `ready` flag to indicate fetch is complete
  const ready = user !== undefined;

  return (
    <UserContext.Provider value={{ user, setUser, userInfo, setUserInfo, ready }}>
      {children}
    </UserContext.Provider>
  );
}
