"use client"

import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";
import { Plus } from "@/components/icons/plus";
import { House } from "@/components/icons/house";
import { FolderUp } from "@/components/icons/folder-up";

const ButtonNav= ()=>{
    const supabase = supabaseClient();
    const router = useRouter();

    const goPlus= ()=>{
        router.push(`/plus`);
    }
    
       return(
        <div>
            <Plus onClick={goPlus()} />
            <House />
            <FolderUp />

        </div>
       )
};
export default ButtonNav;