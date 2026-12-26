import ContactSupportScreen from "@/screens/ContactSupport/ContactSupportScreen";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function SupportPage() {
  return <div className={inter.className}><ContactSupportScreen /></div>;
}
