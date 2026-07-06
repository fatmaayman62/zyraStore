"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form" 
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card 
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useSearchParams } from "next/navigation" 
import { useState } from "react"
import { Spinner } from "@/components/ui/spinner"
import { useRouter } from "next/navigation"

/* ✅ Password must:
   - At least 8 characters
   - 1 uppercase
   - 1 lowercase
   - 1 number
   - 1 special character
*/
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  const egyptPhoneRegex = /^(?:\+20|0)?1[0125][0-9]{8}$/;

const formSchema = z.object({
    name:z.string()
    .min(2, "min length is 2")
    .nonempty( "Name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      passwordRegex,
      "Password must include uppercase, lowercase, number, and special character"
    ),
    rePassword:z.string(),
    phone:z.string().nonempty("Phone is required").regex(
      egyptPhoneRegex,
      "Invalid phone number"
    )
}).refine(dataREG=>dataREG.password==dataREG.rePassword , {
  message: "Passwords do not match",
  path: ["rePassword"],
})

type FormField = z.infer<typeof formSchema> 
import { FailedLoginResponse, SuccessLoginResponse } from "@/interfaces"

function RegisterForm() {
  const router=useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<string>('');

  const form = useForm<FormField>({
    resolver: zodResolver(formSchema),
    mode: "onBlur", // 👈 عشان يظهر error مباشرة
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  })


  async function onSubmit(data: FormField) {
    setMessageError('');
    setIsLoading(true);
    //this function take type of provider and object exist inside my data and next-auth have some options
    const response=await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup",{
      method:'POST',
      body:JSON.stringify(data),
      headers:{
        "Content-Type":"application/json"
      }
    });
    const dataRes:SuccessLoginResponse|FailedLoginResponse=await response.json();
  
    setIsLoading(false); 
    if(dataRes?.message==="success"){
      router.push('/login');
    }else{
      setMessageError(dataRes?.message);
    }
 
     
  }


  return (
        <Card className="w-full sm:max-w-sm p-4">
      {messageError!==''&&<p className="text-red-500 text-sm text-center">{messageError}</p>
 }
        <form id="login-form" className="w-500" onSubmit={form.handleSubmit(onSubmit)}>
          {/* ================= Name ================= */}
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="name">
                    Name
                  </FieldLabel>

                  <Input 
                    {...field}
                    id="name"
                    type="text"
                    placeholder="Enter Your Name"
                    autoComplete="name"
                  />

                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          {/* ================= EMAIL ================= */}
          <FieldGroup className="mt-2">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="email">
                    Email
                  </FieldLabel>

                  <Input 
                    {...field}
                    id="email"
                    type="email"
                    placeholder="xxxxx@gmail.com"
                    autoComplete="email"
                  />

                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {/* ================= PASSWORD ================= */}
          <FieldGroup className="mt-2">
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="password">
                    Password
                  </FieldLabel>

                  <Input
                    {...field}
                    id="password"
                    type="password"
                    placeholder="Fatma@123"
                    autoComplete="current-password"
                  />

                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          {/* ================= RE-PASSWORD ================= */}
          <FieldGroup className="mt-2">
            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="rePassword">
                    RePassword
                  </FieldLabel>

                  <Input
                    {...field}
                    id="rePassword"
                    type="password"
                    placeholder="xxxx@123"
                    autoComplete="rePassword"
                  />

                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          {/* ================= PHONE ================= */}
          <FieldGroup className="mt-2">
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="phone">
                    Phone
                  </FieldLabel>

                  <Input
                    {...field}
                    id="phone"
                    type="text"
                    placeholder="+20 1XXXXXXXXX"
                    autoComplete="phone"
                  />

                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
        <Button
          disabled={isLoading}
          type="submit"
          form="login-form"
          className="w-full"
        >
          {isLoading&&<Spinner />}
          Register
        </Button>
   
 
  
    </Card> 
  )
}

export default RegisterForm



 