import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const UserContext = createContext(null)

export function UserProvider({ children }){
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('auth')
      if (raw){
        const { user: u, token: t } = JSON.parse(raw)
        setUser(u)
        setToken(t)
        if (t) axios.defaults.headers.common['Authorization'] = `Bearer ${t}`
      }
    }catch(e){console.warn('Failed to load user', e)}
  }, [])

  const login = (userData, t) => {
    setUser(userData)
    setToken(t)
    try{ 
      localStorage.setItem('auth', JSON.stringify({ user: userData, token: t }))
      axios.defaults.headers.common['Authorization'] = `Bearer ${t}`
    }catch(e){/* ignore */}
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    try{ 
      localStorage.removeItem('auth')
      delete axios.defaults.headers.common['Authorization']
    }catch(e){}
  }

  return (
    <UserContext.Provider value={{ user, token, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser(){
  return useContext(UserContext)
}
