import { Outlet } from "react-router";
import Navbar from "~/components/navbar";

export default function AppLayout() {
    return (

    <div
    className="min-h-screen bg-background"
    >
        <Navbar />
        <main className="flex-1 p-6 md:p-8">
          <Outlet />
        </main>
    </div>
    )
}