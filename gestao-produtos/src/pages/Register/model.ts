import { api } from "@/services/HttpRequest";
import { useState } from "react";
import { toast } from "sonner";

export const useRegisterModel = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

   const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };


  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(name, email, password);
  };

  async function register(name: string, email: string, password: string) {
    try {
      await api.post("auth/register", {
        name,
        email,
        password,
      }).then((res) => {
        if (res.status == 200) {
          toast.success("Usuário cadastrado com sucesso!");
        }
      });
    } catch (error) {
      toast.error("Erro ao cadastrar usuário.");
    }
  }
  return {
    name,
    email,
    password,
    handleRegister,
    handleNameChange,
    handleEmailChange,
    handlePasswordChange,
  };
};
