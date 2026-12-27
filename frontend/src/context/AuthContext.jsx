import { createContext, useState } from "react";

export const AuthContext=createContext();

export const AuthContextProvider=({children})=>{
    const [isLoggedin,setIsLoggedin]=useState();
    const[user,setUser]=useState(null);

    const value={user};
    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}