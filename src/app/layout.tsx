import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/widgets/header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jinyoung's Blog",
  description: "개인 블로그",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.has("auth_token");

  let initialUser = null;
  try {
    const userCookie = cookieStore.get("user");
    if (userCookie) {
      initialUser = JSON.parse(decodeURIComponent(userCookie.value));
    }
  } catch (error) {
    console.error("Failed to parse user cookie:", error);
  }

  return (
    <html lang="ko">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Header initialAuth={isAuthenticated} initialUser={initialUser} />
        {children}
      </body>
    </html>
  );
}
