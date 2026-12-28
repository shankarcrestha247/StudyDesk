import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import { SidebarContext } from "../../context/SidebarContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const showFooter = pathname === "/" || pathname === "/login" || pathname === "/register";
  return (
    <SidebarContext.Provider value={{ sidebarCollapsed, setSidebarCollapsed }}>
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      {showFooter && <Footer />}
    </div>
    </SidebarContext.Provider>
  );
}
