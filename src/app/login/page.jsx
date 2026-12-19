"use client"

import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";
import { useState } from "react";

const login = ()=>{
    const router = useRouter();
    const supabase = supabaseClient();

    const [info , setInfo] = useState(
        {
            email: "",
            password: "",
        }
    );
    const handleUserInfo= (event)=>{
        if(event.target.name === "email"){
            setInfo({...info , email: event.target.value});
        }
        else if(event.target.name === "password"){
            setInfo({...info , password: event.target.value});
        }
    }

    const handleLogin= async()=>{
        const response = await supabase.auth.signInWithPassword({
            email: info.email,
            password: info.password,
        });
        router.push(`/home`);
        console.log(response, "sd")

    }

    
   return(
    <div>
        
        <input placeholder="email" value={info.email} name="email" onChange={(e)=>handleUserInfo(e)}/>
        <input placeholder="password" value={info.password} name="password" onChange={(e)=>handleUserInfo(e)}/>
        <button onClick={handleLogin}>Login</button>

        <p> Don't have an account</p>
        <button>Sign up</button>

    </div>
   )
};
export default login;