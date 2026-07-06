
"use client"
import { SessionProvider } from 'next-auth/react'
import { ReactNode } from 'react'

import { Toaster } from "react-hot-toast";  
import Navbar from '@/app/_Component/Navbar';
import CartContextProvider from '../Context/CartContext';
function Provider({children}:{children:ReactNode}) {
  return (
    <SessionProvider>
        <CartContextProvider>
          <Navbar></Navbar>
          <Toaster position="top-center" reverseOrder={false} />
          {children}
        </CartContextProvider>
    </SessionProvider>
  )
}

export default Provider