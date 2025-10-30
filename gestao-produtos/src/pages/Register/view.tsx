import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "motion/react";
import { Toaster } from "@/components/ui/sonner";
import type { useRegisterModel } from "./model";

export const RegisterView = ({
  name,
  email,
  password,
  handleRegister,
  handleNameChange,
  handleEmailChange,
  handlePasswordChange,
}: ReturnType<typeof useRegisterModel>) => {
  return (
    <motion.section
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.2 }}
      className="flex items-center justify-center h-screen"
    >
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex flex-row text-3xl font-bold">
            Gestão.<p className="text-violet-700">App</p>
          </CardTitle>
          <CardDescription>Faça aqui seu cadastro!</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="grid w-full gap-4">
            <div className="grid gap-2">
              <Label className="text-slate-800" htmlFor="email">
                Nome Completo
              </Label>
              <Input
                value={name}
                onChange={handleNameChange}
                type="text"
                id="name"
                placeholder="Digite seu nome completo"
              />
            </div>
            <div className="grid gap-2">
              <Label className="text-slate-800" htmlFor="email">
                Email
              </Label>
              <Input
                value={email}
                onChange={handleEmailChange}
                type="email"
                id="email"
                placeholder="Digite seu email"
              />
            </div>
            <div className="grid gap-2">
              <Label className="text-slate-800" htmlFor="password">
                Senha
              </Label>
              <Input
                value={password}
                onChange={handlePasswordChange}
                type="password"
                id="password"
                placeholder="Digite sua senha"
              />
            </div>
            <div className="flex justify-center">
              <Button
                type="submit"
                className="w-[70%] mt-4 text-white bg-violet-900 hover:bg-violet-950 rounded-full cursor-pointer"
              >
                Cadastrar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Toaster />
    </motion.section>
  );
};
