"use client"
import { useSession } from 'next-auth/react'
import React from 'react'

function Layout({children}:{children:React.ReactNode}) {
  const { status } = useSession()
 
  return (
    <div className={`${status=="authenticated"&&"py-20"} sm:container px-2 sm:px-0`}>{children}</div>
  )
}

export default Layout