"use client";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";
export default function LoginDialog(){
  const [email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  return(
      <div >

    <Input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
    <Input placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
<Button className="border bg-blue-500" onClick={()=>{
        
}}>Submit</Button>
    </div>
  )
}