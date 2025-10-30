import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Link, useLocation } from "react-router-dom";
import { headerItens as items } from "@/constants/headerItens";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useContext } from "react";
import type { AuthContextData } from "@/types/AuthContextData";
import { AuthContext } from "@/contexts/AuthContext";

export const Header = () => {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext) as AuthContextData

  return (
    <header className="bg-white w-full flex flex-col h-48">
      <div className="flex justify-end items-center w-full h-[35%] border-b-[1px] border-gray-50">
        <div className="flex border-l-[1px] flex-row justify-center w-[15%] gap-5">
          <div className="flex p-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex flex-row items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <span className="text-clip">{user?.name.split(" ")[0]}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem><button onClick={logout}>Logout</button></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
      <div className="flex items-end h-[65%] gap-4 p-4">
        {items.map((item, index) => {
          const isActive = location.pathname.includes(item.url);

          return (
            <div key={index}>
              <Button
                className={`${
                  isActive
                    ? "bg-gray-50 text-violet-700"
                    : "bg-transparent text-slate-800"
                } rounded-full w-full h-10 hover:bg-gray-50 cursor-pointer`}
              >
                <Link to={item.url}>{item.title}</Link>
              </Button>
            </div>
          );
        })}
      </div>
    </header>
  );
};
