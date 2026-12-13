"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
export default async function Register({name,email,password,bio}:{name:string,email:string,password:string,bio:string}){
  if (!name.trim() || !email.trim() || !password.trim()) {
  return {
    success: false,
    message: "Please fill in all required fields",
  };
}
const existingUser=await prisma.user.findUnique({
where:{email:email.trim()}
});
if(existingUser){
return{
  success:false,
  message:"Email already exist"
}

}

const hashPassword=await bcrypt.hash(password,10);
const user=await  prisma.user.create({
  data:{
    name:name.trim()  ,
    email:email.trim(),
    password:hashPassword,
    bio:bio.trim()||null
  },
  select:{
    id:true,
    name:true,
    email:true,
    bio:true
  }
});
return{
  success:true,
  message:"Register  successful",
  user
}
  
}