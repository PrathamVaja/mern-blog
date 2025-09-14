import AppSidebar from "@/components/AppSidebar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <SidebarProvider>
        <Header />
        <AppSidebar />
        <main className=" w-full min-h-[calc(100vh-58px)] ">
          <div className=" w-full pt-[100px]  min-h-[calc(100vh-58px)]">
            <Outlet />
          </div>
          <Footer />
        </main>
      </SidebarProvider>
    </>
  );
};

export default Layout;
