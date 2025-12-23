import { Outlet } from "react-router-dom";
import Header from "./Header";
import { useState } from "react";
import Sidebar from "./Sidebar";

function AppLayout({ sidebarContent }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="grid h-screen grid-rows-[4rem_1fr] md:grid-rows-[auto_1fr] md:grid-cols-[15rem_1fr] ">
      <Header toggleSidebar={toggleSidebar} />
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar}>
        {sidebarContent}
      </Sidebar>
      <div className="bg-secondary-100 p-8 overflow-y-auto">
        <div className="mx-auto max-w-5xl flex flex-col gap-y-12">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
