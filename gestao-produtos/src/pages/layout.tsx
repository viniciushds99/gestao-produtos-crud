import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <SidebarProvider>
      <Navbar />
      <main className="flex flex-col w-full">
        <Header />
        <section className="max-h-screen">
          <Toaster />
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
};
