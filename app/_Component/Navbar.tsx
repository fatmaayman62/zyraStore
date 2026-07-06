"use client"
import Link from 'next/link'
import { useContext } from 'react'
import { TiUser } from "react-icons/ti";
import { LiaOpencart } from "react-icons/lia";
import { usePathname } from 'next/navigation';
import { IoLogoDeviantart } from "react-icons/io5"; 
import { TbActivityHeartbeat } from "react-icons/tb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu" ;
import { CartContext } from '@/components/Context/CartContext';
import { signOut, useSession } from 'next-auth/react';
function Navbar() {
  const pathName=usePathname();
  const context=useContext(CartContext);
    const { status } = useSession()
  if(!context)return null;
  const {cartProducts,washingListContainer}=context;




  return (
    <div className='bg-gray-100 py-2.5 fixed inset-x-0 z-20'>
        
        <nav className="sm:container px-2 sm:px-0 mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <IoLogoDeviantart className='text-2xl text-blue-500' />
            <h1 className='italic'>yra<span className='text-blue-500'>S</span>tore</h1>
          </div>
          
            <ul className="flex gap-6">
                <li><Link className={pathName=="/"?"active":""} href={'/'}>Home</Link></li>
                <li><Link className={pathName.includes("/products")?"active":""} href={'/products'}>Products</Link></li>
                <li><Link className={pathName=="/brands"?"active":""} href={'/brands'}>Brands</Link></li>
                <li><Link className={pathName=="/categories"?"active":""} href={'/categories'}>Categories</Link></li> 
            </ul>
 

            <div className="flex gap-4 items-center">

              
              <DropdownMenu>
              <DropdownMenuTrigger className={'cursor-pointer outline-0'}>
                <TiUser className='text-xl' /> 
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <Link href={'/profile'}>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                  </Link> 
                </DropdownMenuGroup>
                <DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  {status!=="authenticated"?<>
                  <Link href={'/login'}>
                    <DropdownMenuItem>Login</DropdownMenuItem>
                  </Link>
                  <Link href={'/register'}>
                    <DropdownMenuItem>Register</DropdownMenuItem>
                  </Link>
                  </>:
                    <DropdownMenuItem className={'text-red-500 hover:text-red-600'} onClick={()=>{signOut({
                      callbackUrl:'/login'
                    })}}>LogOut</DropdownMenuItem>
                  }
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {status=="authenticated"&&<>
              <Link href={'/wishlist'}>
                <div className="relative p-3 ps-0">
                  <TbActivityHeartbeat className='text-xl' />
                 {washingListContainer&&washingListContainer.count!=0&&<p className='size-4 p-1 text-[12px] flex items-center justify-center bg-blue-500 text-white rounded-full absolute top-0 right-0'><span>{washingListContainer.count}</span></p>}
                </div>
              </Link>

              <Link href={'/cart'}>
                <div className="relative p-3 ps-0">
                  <LiaOpencart className='text-xl' />
                 {cartProducts?.numOfCartItems!=0&& <p className='size-4 p-1 text-[12px] flex items-center justify-center bg-blue-500 text-white rounded-full absolute top-0 right-0'><span>{cartProducts?.numOfCartItems}</span></p>}
                </div>
              </Link>
            </>} 
            </div>

        </nav>

    </div>
  )
}

export default Navbar