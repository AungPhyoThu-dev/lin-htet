"use server"
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { createHash, randomBytes } from "crypto";
import { cookies } from "next/headers";

export default async function Login({email,password}:{
  email:string,password:string
}){

  const existUser=await prisma.user.findUnique({
    where:{email:email}
  
  });
 if(!existUser){
  return{
    success:false,
    message:"User not found"
  }

 }
 const isMath=await bcrypt.compare(password,existUser.password)
 if(!isMath){
  return{
    success:false,
    message:"Incorrect Passowrd"
  }
 }
 const sessionToken=randomBytes(32).toString("hex");
 const sessionTokenHash=createHash("sha256").update(sessionToken).digest("hex");
 const expiresAt=new Date();
expiresAt.setDate(expiresAt.getDate()+7);
await prisma.session.create({
  data:{
    sessionId:sessionTokenHash,
    userId:existUser.id,
    expiresAt
  }
})
const cookieStore=await cookies();
cookieStore.set("session",sessionToken,{
  httpOnly:true,
  secure:process.env.NODE_ENV==="production",
  sameSite:"lax",
  path:"/",
  expires:expiresAt,
})
 return {
  success:true,
  message:"Login successful"
 }
}