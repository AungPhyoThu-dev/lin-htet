"use server"
import { prisma } from "@/lib/prisma";

export default async function Login({email,password}:{
  email:string,password:string
}){

  const user=await prisma.user.findUnique({
    where:{email:email}
  });
  if(!user){
    return null
  }
  
  return user;
}