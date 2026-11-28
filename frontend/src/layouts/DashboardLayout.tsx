
import { Outlet } from "react-router-dom";
import Sidebar from "../shared/layout/sidebar";
import Navbar from "../shared/layout/navbar";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#F5F8F6]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Navbar />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
