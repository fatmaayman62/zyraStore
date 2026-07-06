import { AuthOptions } from "next-auth";
import { FailedLoginResponse, SuccessLoginResponse } from "@/interfaces";
import CredentialsProvider from "next-auth/providers/credentials"


export const authArgument:AuthOptions={
    //all my provider inside arr like OAUTH - email - Credentials
    providers:[
        //take one ARGUMENT then we make {} inside it all my options
        CredentialsProvider({
            name:"Fatma",
            //what i need to make login
            credentials:{
                email:{},
                password:{}
            },

            //put init function allowed to make request
            authorize:async (credentials)=>{
                const response=await fetch(`${process.env.API_URL}/auth/signin`,{
                    method:"POST",
                    body:JSON.stringify({
                        email:credentials?.email,
                        password:credentials?.password
                    }),
                    headers:{
                        "Content-Type":"application/json"
                    }

                });
                const data:SuccessLoginResponse|FailedLoginResponse=await response.json();

                if("token" in data){
                    //{} must have id
                    //must each user have id
                    //now we must edit on user because next-auth as a default understand that each user have name-email-image
                    //so we must next-auth my data untill i can use it in anywhere
                    //we will make types/next-auth.d.ts to put types 
                    return {
                        id:data.user.email,
                        user:data.user,
                        token:data.token,
                    }
                }else{
                    throw new Error(data.message);
                }
 
            }
        })
    ],
    callbacks:{ 

        jwt:({token,user})=>{
            if(user){
                token.user=user.user;
                token.token=user.token;
            }
            return token;
        },
        session:({session,token})=>{
            //thing we want return from encryption
            session.user=token.user
            return session; 
        }
    },
    pages:{
        signIn:"/login",
        //in state of error redirect to login page
        error:'/login'
    },
    secret:process.env.BETTER_AUTH_SECRET
}