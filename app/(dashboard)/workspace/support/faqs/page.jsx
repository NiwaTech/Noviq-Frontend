import FaqScreen from "@/screens/FAQS/FaqScreen";
import localFont from "next/font/local";

const inter = localFont({ src: "../../../../src/screens/FAQS/fonts/Inter-Variable.ttf", weight: "100 900", display: "swap" });

export default function FaqPage() {
  return <div className={inter.className}><FaqScreen /></div>;
}
