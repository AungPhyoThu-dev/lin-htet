"use client";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import Register from "./Register";
export default function RegisterDialog(){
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
    console.log("Register successful");
  console.log(result.user);
  }
  return(
    <form onClick={handleClick} className="w-[500px] mx-auto mt-10 gap-2  flex justify-center flex-col items-center">
      <Input placeholder="username" className="p-5" value={formData.name} onChange={(e)=>{
        setFormData({...formData,name:e.target.value})
      }}/>
     

      <Input placeholder="email" className="p-5" value={formData.email} onChange={(e)=>{
        setFormData({...formData,email:e.target.value})
      }}/>
      <Input placeholder="password" className="p-5" value={formData.password} onChange={(e)=>setFormData({...formData,password:e.target.value})}/>
   <Textarea
  placeholder="Bio"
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
      <Button className="border bg-blue-400" type="submit">Register</Button>
    </form>
  )
}