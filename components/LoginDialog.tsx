"use client";
import { emit } from "process";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";
import Login from "./Login";
export default function LoginDialog(){
  const[error,setError]=useState("")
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
 console.log("Login successful");
}
  return(
      <form onClick={handleClick}  className="w-[500px] mx-auto mt-10 gap-2 flex flex-col">

    <Input placeholder="Email" value={formData.email} onChange={(e)=>{
      setFormData({...formData,email:e.target.value})
    }} className="p-5"/>
    <Input placeholder="password" className="p-5" value={formData.password} onChange={(e)=>{
      setFormData({...formData,password:e.target.value})
    }}/>
    {error&&(
  <p className="text-red-500 text-sm self-start">{error}</p>
)}
<Button  className="border bg-blue-500" type="submit">Submit</Button>
    </form>
  )
}