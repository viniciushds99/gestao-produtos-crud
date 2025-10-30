import { Package } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { Link, useLocation } from "react-router-dom";

export const Navbar = () => {
  const items = [
    {
      title: "Produtos",
      url: "/produtos",
      icon: <Package className="h-full w-[22px]" />,
    },
  ];

  const location = useLocation();

  return (
    <Sidebar className="border-none">
      <SidebarContent className="bg-white p-3">
        <div className="p-5">
          <h1 className="flex flex-row text-3xl font-bold">
            Gestão.<p className="text-violet-700">App</p>
          </h1>
        </div>
        <SidebarGroup>
          <SidebarGroupLabel>GERAL</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = location.pathname.includes(item.url);

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        to={`${item.url}/dashboard`}
                        className={`h-[50px] flex items-center gap-2 ${
                          isActive ? "bg-gray-50" : null
                        }`}
                      >
                        <div className={`h-full w-auto transition-colors ${
                              isActive ? "text-violet-700" : "text-slate-800"
                            }`}>
                          {item.icon}
                        </div>
                        <span className="text-[16px]">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
