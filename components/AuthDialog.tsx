import { useState } from "react";
import LoginDialog from "./LoginDialog";
import RegisterDialog from "./RegisterDialog";

export default function AuthDialog(){
    const[registerOpen,setRegiseterOpen]=useState(false);
    return(
        <>
        <LoginDialog onSignUp={()=>setRegiseterOpen(true)}/>
        <RegisterDialog registerOpen={registerOpen} setRegisterOpen={setRegiseterOpen}/>
        </>
    )
}