import { createContext, useContext, useState } from "react";
const LightboxContext = createContext()
export function LightBoxProvider({children}){
    const [activateLightbox, setActivateLightbox] = useState(false)
    function toggleLightbox(){
        setActivateLightbox((previous) => !previous)
    }
    return(
        <LightboxContext.Provider value={{activateLightbox, toggleLightbox}}>
            {children}
        </LightboxContext.Provider>
    )
}

 export function useLightbox(){
    const context = useContext(LightboxContext)
    if(!context){
        throw new Error("debes usar uselightbox debtro del lighboxProvider")
    }
      return context  
}