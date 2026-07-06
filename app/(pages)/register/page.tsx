import React from 'react'
import RegisterForm from './_Commponent/RegiaterForm/RegisterForm'

function Register() {
  return (
        <div className='min-h-screen flex flex-col gap-4 items-center justify-center w-full'>
          <h1 className='text-center'>Welcome To EveryOne!</h1>
          <RegisterForm />
        </div>
  )
}

export default Register