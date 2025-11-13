"use client"
import { useAuthStore } from "@/store/useAuthStore"
import { useEffect } from "react"

export default function Inicio(){
    const {acessToken, refreshToken, init} = useAuthStore()

    useEffect(()=>{
        init()
    },[init])
    return (
        <>
            <h1>
                Tela inicial
            </h1>
            <p>
                acess token: {acessToken}
            </p>
            <p>
                refreshToken: {refreshToken}
            </p>
        </>
    )
}