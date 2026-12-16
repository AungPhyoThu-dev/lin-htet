"use client";
import { emit } from "process";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { UserRound } from "lucide-react";
import { useState } from "react";
import Login from "./Login";
import Link from "next/link";
import{Dialog,DialogTrigger,DialogContent,DialogFooter,DialogHeader,DialogTitle} from "./ui/dialog";
export default function LoginDialog({onSignUp}:{onSignUp:()=>void}){
  const[error,setError]=useState("")
  const [open,setOpen]=useState(false)
const [formData,setFormData]=useState({
  email:"",
  password:""
})
const handleClick=async(e:React.FormEvent<HTMLFormElement>)=>{
  e.preventDefault();
  const form=e.currentTarget;
setError("")
const result=await Login(formData);
if(!result.success){
  setError(result.message);
  return
}
form.reset();
setFormData({
  email:"",
  password:""
})
setOpen(false);
 console.log("Login successful");
}
  return(
  <Dialog open={open} onOpenChange={setOpen}   >
    <DialogTrigger
  render={
    <Button variant="ghost" size="icon">
      <UserRound />
    </Button>
  }
/>

  <DialogContent className="w-[calc(100%-2rem)] sm:max-w-[425px] bg-white text-gray-900" >
<DialogHeader>
  <DialogTitle className="text-2xl font-bold text-center">
    Lin Htet
  </DialogTitle>
   <p className="text-sm text-gray-500 text-center">
        Welcome back! Please login to your account.
      </p>
</DialogHeader>
       <form onSubmit={handleClick}  className="w-full mx-auto mt-5 gap-2 flex flex-col">
     
<p>Email address</p>
    <Input placeholder="you@example.com" type="email" value={formData.email} onChange={(e)=>{
      setFormData({...formData,email:e.target.value})
    }} className="p-5 focus-visible:ring-blue-400 focus-visible:border-blue-400"/>
    <p>Password</p>
    <Input placeholder="password" type="password" className="p-5 focus-visible:ring-blue-400 focus-visible:border-blue-400" value={formData.password} onChange={(e)=>{
      setFormData({...formData,password:e.target.value})
    }}/>
    {error&&(
  <p className="text-red-500 text-sm self-start">{error}</p>
)}
<Button  className="border bg-orange-500 p-5 text-white mt-3" type="submit">Login</Button>
<DialogFooter className="w-full flex flex-row justify-center items-center gap-2 sm:justify-center border-none">
  <p>Don't have an account?</p>
 <button type="button" onClick={()=>{
  setOpen(false);
  onSignUp()
 }}  className="text-orange-500 font-semibold hover:underline">
  Sign up
 </button>
</DialogFooter>
    </form>
    </DialogContent>
  </Dialog>
     
  )
}