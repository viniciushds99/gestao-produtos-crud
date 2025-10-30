import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import type { useLoginModel } from "./model";
import { useEffect } from "react";

export const LoginView = ({
  handleEmailChange,
  handlePasswordChange,
  handleLogin
}: ReturnType<typeof useLoginModel>) => {

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("t");

    if(token){
      navigate("/produtos/dashboard")
    }
  }, []);


  return (
    <motion.section
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.2 }}
      className="flex items-center justify-center h-screen"
    >
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex flex-row text-3xl font-bold">
            Gestão.<p className="text-violet-700">App</p>
          </CardTitle>
          <CardDescription>Faça seu login para continuar</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid w-full gap-4">
            <div className="grid gap-2">
              <Label className="text-slate-800" htmlFor="email">
                Email
              </Label>
              <Input type="email" id="email" onChange={handleEmailChange} placeholder="Digite seu email" />
            </div>
            <div className="grid gap-2">
              <Label className="text-slate-800" htmlFor="password">
                Senha
              </Label>
              <Input
                type="password"
                id="password"
                onChange={handlePasswordChange}
                placeholder="Digite sua senha"
              />
            </div>
            <div className="flex justify-center">
              <Button
                type="submit"
                className="w-[70%] mt-4 text-white bg-violet-900 hover:bg-violet-950 rounded-full cursor-pointer"
              >
                Entrar
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter className="p-2 flex justify-center">
          <p className="text-sm text-gray-500">
            Não tem uma conta?{" "}
            <Link to="/register" className="text-violet-700 hover:underline">
              Registre-se
            </Link>
          </p>
        </CardFooter>
      </Card>
    </motion.section>
  );
};
