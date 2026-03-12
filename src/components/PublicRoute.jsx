import React, { Children } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const PublicRoute = () => {

    const loggedIn = useSelector((state)=>state.user.currentUser)

    if(loggedIn){
        return <Navigate to='/home' />
    }

  return (
    <Outlet />
  )
}

export default PublicRoute