"use client";
import { emit } from "process";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { UserRound } from "lucide-react";
import { useState } from "react";
import Login from "./Login";
import{Dialog,DialogTrigger,DialogContent,DialogFooter} from "./ui/dialog";
export default function LoginDialog(){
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
  <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger
  render={
    <Button variant="ghost" size="icon">
      <UserRound />
    </Button>
  }
/>
    <DialogContent className="w-[calc(100%-2rem)] sm:max-w-[425px]">
       <form onSubmit={handleClick}  className="w-full mx-auto mt-10 gap-2 flex flex-col">

    <Input placeholder="Email" type="email" value={formData.email} onChange={(e)=>{
      setFormData({...formData,email:e.target.value})
    }} className="p-5"/>
    <Input placeholder="password" type="password" className="p-5" value={formData.password} onChange={(e)=>{
      setFormData({...formData,password:e.target.value})
    }}/>
    {error&&(
  <p className="text-red-500 text-sm self-start">{error}</p>
)}
<Button  className="border bg-blue-500" type="submit">Submit</Button>
    </form>
    </DialogContent>
  </Dialog>
     
  )
}