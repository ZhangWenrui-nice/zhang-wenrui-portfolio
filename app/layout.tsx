import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "张纹瑞｜研究、分析与项目作品集",
  description: "张纹瑞的个人履历、项目研究、行业报告与荣誉成果展示。",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
