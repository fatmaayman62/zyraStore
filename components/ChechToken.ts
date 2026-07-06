"use server"
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers"; 


export async function CheckedToken() {
    //cookies return name and value  
    const x=(await cookies()).get('next-auth.session-token')?.value;
      const accessToken=await decode({token:x,secret:process.env.NEXTAUTH_SECRET!});
      return accessToken;
    
}