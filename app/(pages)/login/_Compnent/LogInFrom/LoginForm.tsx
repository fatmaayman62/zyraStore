"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { signIn  } from "next-auth/react"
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
// import { useRouter } from "next/navigation"

/* ✅ Password must:
   - At least 8 characters
   - 1 uppercase
   - 1 lowercase
   - 1 number
   - 1 special character
*/
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

const formSchema = z.object({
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
})

type FormField = z.infer<typeof formSchema>

export function LoginForm() {
  // const router=useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const paramsSearch=useSearchParams();  

  const form = useForm<FormField>({
    resolver: zodResolver(formSchema),
    mode: "onBlur", // 👈 عشان يظهر error مباشرة
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(data: FormField) {
    setIsLoading(true);
    //this function take type of provider and object exist inside my data and next-auth have some options
    const response=await signIn('credentials',{
      //what will redirect after success login
      callbackUrl:paramsSearch.get('callback-url')??'/',
      //if it false will make redirect it manual if response.ok
      redirect:true,
      email:data.email,
      password:data.password
    });
    setIsLoading(false); 
 
     
  }

  return ( 
    <Card className="w-full sm:max-w-sm p-4">
      {paramsSearch.get("error")&&<p className="text-red-500 text-sm text-center">{paramsSearch.get("error")}</p>
 }
        <form id="login-form" className="w-500" onSubmit={form.handleSubmit(onSubmit)}>
          {/* ================= EMAIL ================= */}
          <FieldGroup>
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
        </form>
        <Button
          disabled={isLoading}
          type="submit"
          form="login-form"
          className="w-full"
        >
          {isLoading&&<Spinner />}
          Log In
        </Button>
   
 
  
    </Card> 
  )
}