"use server"
import isAuth from "@/lib/auth";

export default async function AddToCard(){
  const user=await isAuth()
  if(!user){
    return{
      success:false,
      message:"Please Login first",
      isGuest:true,
    }
    
  }
}