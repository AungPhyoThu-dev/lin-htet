import { cookies } from "next/headers";
import { createHash } from "crypto";
import { prisma } from "./prisma";
export default async function isAuth() {
  const cookieStore=await cookies();
  const token=cookieStore.get("session")?.value;
if(!token){
  return null;
}
  const hashToken=createHash("sha256").update(token).digest("hex")

 const session= await prisma.session.findUnique({
    where:{
      sessionId:hashToken
    },
    include:{
user:true
    }
  })
  if(!session||session.expiresAt<new Date()){
    return null
  }
    return session.user;
}