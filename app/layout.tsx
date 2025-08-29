import type { Metadata } from "next";
import { red_hat_text } from "@/app/fonts/font";
import "./globals.css";
import { AppProvider } from "./context/AppContext";



export const metadata: Metadata = {
  title: "Product List",
  description: "Coded by Tridwan. Design by Frontendmentor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${red_hat_text.className}`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
