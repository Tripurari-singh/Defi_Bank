"use client";

import { usePathname } from "next/navigation";
import { WalletProvider } from "@/context/WalletContext";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";

  if (isLanding) {
    return <WalletProvider>{children}</WalletProvider>;
  }

  return (
    <WalletProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 p-4 lg:p-8 bg-mesh">{children}</main>
        </div>
      </div>
    </WalletProvider>
  );
}
