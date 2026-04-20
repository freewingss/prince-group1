import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";

export const Layout = () => (
  <div className="min-h-screen flex flex-col relative overflow-hidden">
    {/* Floating decorative shapes */}
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-primary/30 blur-3xl animate-float-slow" />
      <div className="absolute top-1/2 -right-40 w-[28rem] h-[28rem] rounded-full bg-primary-glow/20 blur-3xl animate-float" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-primary/20 blur-3xl animate-float-slow" />
    </div>
    <Navbar />
    <main className="flex-1 pt-24">
      <Outlet />
    </main>
    <Footer />
    <WhatsAppFab />
  </div>
);
