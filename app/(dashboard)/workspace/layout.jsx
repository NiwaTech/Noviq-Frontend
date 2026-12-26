import SideNav from "@/navigation/SideNav";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function WorkspaceLayout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <SideNav supportFontClass={inter.className} />
      <main className="flex-1 min-w-0 overflow-y-auto p-4 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:pb-4 custom-scrollbar">
        {children}
      </main>
    </div>
  );
}
