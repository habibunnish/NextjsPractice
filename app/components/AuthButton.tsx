'use client'
import { signIn,signOut, useSession } from "next-auth/react";

export default function AuthButton() {

    const {data:session,status} = useSession();
    console.log('session data:', session);
    console.log("Auth status", status);
    if(status ==='loading'){
        return <p>Loading authentication...</p>
    }
    return(
        <div>{session?(
            <div>
                <p>welcome, {session.user?.name}</p>
                <button onClick={()=>signOut()}>Sign out</button>
            </div>
        ):(
            <button onClick={()=>signIn()}>Sign In</button>
        )}
        </div>
    )
}