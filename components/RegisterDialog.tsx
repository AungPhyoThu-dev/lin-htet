"use client";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import Register from "./Register";
import{Dialog,DialogTrigger,DialogContent,DialogFooter,DialogHeader,DialogTitle} from "./ui/dialog";
export default function RegisterDialog({registerOpen,setRegisterOpen}:{
  registerOpen:boolean,
  setRegisterOpen:(open:boolean)=>void;
}){
  const [error,setError]=useState("");
  const [formData,setFormData]=useState({
    name:"",
    password:"",
    email:"",
    bio:""
  })
  const handleClick=async(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const form=e.currentTarget;
    setError("");
    const result=await Register(formData);
    if(!result.success){
setError(result.message)
return;
    }
    
    form.reset();

    setFormData({
      name: "",
      password: "",
      email: "",
      bio: "",
    });
    setRegisterOpen(false);
    console.log("Register successful");
  console.log(result.user);
  }
  return(
    <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
      
      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-[425px] bg-white text-gray-900">
        <DialogHeader>
  <DialogTitle className="text-2xl font-bold text-center">
       Create Your Account
  </DialogTitle>
   <p className="text-sm text-gray-500 text-center">
        Join Lin Htet and enjoy a better shopping experience.
      </p>
</DialogHeader>
    <form onSubmit={handleClick} className="w-full mx-auto mt-5 gap-2  flex  flex-col">
      <p className="text-sm font-semibold text-gray-700">Username</p>
      <Input placeholder="username" type="username" className="p-5 focus-visible:ring-blue-400 focus-visible:border-blue-400" value={formData.name} onChange={(e)=>{
        setFormData({...formData,name:e.target.value})
      }}/>
     
<p className="text-sm font-semibold text-gray-700">Email address</p>
      <Input placeholder="you@example.com" type="email" className="p-5 focus-visible:ring-blue-400 focus-visible:border-blue-400" value={formData.email} onChange={(e)=>{
        setFormData({...formData,email:e.target.value})
      }}/>
      <p className="text-sm font-semibold text-gray-700">Password</p>
      <Input placeholder="password" type="password" className="p-5 focus-visible:ring-blue-400 focus-visible:border-blue-400" value={formData.password} onChange={(e)=>setFormData({...formData,password:e.target.value})}/>
      <p className="text-sm font-semibold text-gray-700">Bio</p>
   <Textarea
  placeholder="Bio"
  className="p-5 focus-visible:ring-blue-400 mb-5 focus-visible:border-blue-400"
  value={formData.bio}
  onChange={(e) =>
    setFormData({
      ...formData,
      bio: e.target.value,
    })
  }
/>
{error&&(
  <p className="text-red-500 text-sm self-start">{error}</p>
)}
      <Button className="border text-white bg-orange-400 p-5" type="submit">Sign up</Button>
    </form>
      </DialogContent>
   
    </Dialog>
   
  )
}