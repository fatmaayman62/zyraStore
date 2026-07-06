import { authArgument } from "@/types/auth";
import NextAuth from "next-auth";

//NextAuth it return my request but must make export {handler as GET ,handler as POST};
const handler=NextAuth(authArgument);

export {handler as GET ,handler as POST};