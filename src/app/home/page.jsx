"use client"

import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";

const home= ()=>{
    const router = useRouter();
    const supabase = supabaseClient();
    

    



    return(
        <div>
            <button onClick>
                <div>

                </div>
            </button>

        </div>
    )
};
export default home;