import { AuthContext } from "@/contexts/AuthContext"
import type { AuthContextData } from "@/types/AuthContextData"
import { useContext } from "react"
import { useState } from "react"


export const useLoginModel = () => {
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const { login } = useContext(AuthContext) as AuthContextData

    const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    }

    const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value);
    }
    
    const handleLogin = (event: React.FormEvent) => {
        event.preventDefault();
        login(email, password);
    }

    return {
        handleEmailChange,
        handlePasswordChange,
        handleLogin
    }
}