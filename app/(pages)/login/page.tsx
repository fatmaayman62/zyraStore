import React from 'react' 
import { LoginForm } from './_Compnent/LogInFrom/LoginForm'

function Login() {
  return (
    <div className='min-h-screen flex flex-col gap-4 items-center justify-center w-full'>
      <h1 className='text-center'>Welcome To Back!</h1>
      <LoginForm />
    </div>
  )
}

export default Login