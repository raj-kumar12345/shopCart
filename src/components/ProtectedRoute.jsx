import React, { Children } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router';

const ProtectedRoute = () => {

  const loggedIn =   useSelector((state)=>state.user.currentUser);
  
  if(!loggedIn){
    return <Navigate to='/' />
  }

  return (
    <Outlet />
  )
}

export default ProtectedRoute