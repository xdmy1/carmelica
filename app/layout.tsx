import type { Metadata } from "next";
import { Quicksand, Pacifico } from "next/font/google";
import "./globals.css";
import { FloatingHearts } from "@/components/floating-hearts";
import { Toaster } from "sonner";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  display: "swap",
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carmelica — Certiport Networking",
  description: "Platforma de pregătire pentru certificarea Certiport Networking, cu drag pentru Carmelica 💗",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      className={`${quicksand.variable} ${pacifico.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <FloatingHearts density={18} />
        <div className="relative z-10 flex min-h-screen flex-1 flex-col">
          {children}
        </div>
        <Toaster
          position="top-center"
          theme="light"
          richColors
          closeButton
          toastOptions={{
            style: {
              background: "rgba(255, 255, 255, 0.95)",
              border: "1px solid rgba(255, 175, 204, 0.6)",
              color: "#5c1f3a",
              borderRadius: "20px",
              boxShadow: "0 6px 30px rgba(255, 109, 163, 0.3)",
            },
          }}
        />
      </body>
    </html>
  );
}
