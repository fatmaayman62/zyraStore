import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectPages=['/cart','/wishlist','/profile'];
const authPages=['/register','/login'];

export default async function middleware(req:NextRequest) {
    //function middleware must send with it req to get token
    const token=await getToken({req});
    //nextURL place you go
    if(protectPages.includes(req.nextUrl.pathname)){
        if(token){
            return NextResponse.next();
        }else{
            const redirectURL=new URL('/login',process.env.NextAUTH_URL);//URL take base url and you want navigate to
            redirectURL.searchParams.set('callback-url',req.nextUrl.pathname);
            return NextResponse.redirect(redirectURL);
        }
    }


    if(authPages.includes(req.nextUrl.pathname)){
        if(!token){
            return NextResponse.next();
        }else{
            const redirectURL=new URL('/',process.env.NextAUTH_URL);//URL take base url and you want navigate to
            return NextResponse.redirect(redirectURL);
        }
    }

    return NextResponse.next();
    
}