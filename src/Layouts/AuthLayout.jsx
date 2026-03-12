import React, { useState } from 'react'
import Register from '../components/Register'
import Login from '../components/Login'

const AuthLayout = () => {

    const [toggle, setToggle] = useState(false)

  return (
    <div className='h-screen w-full flex items-center justify-center'>
        {
            toggle ? <Register setToggle={setToggle} /> : <Login setToggle={setToggle} />
        }
    </div>
  )
}

export default AuthLayout