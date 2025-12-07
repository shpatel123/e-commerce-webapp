import type { Metadata } from "next";
import "./globals.css";
import { AppContextProvider } from "@/context/AppContext";
import { Toaster } from "react-hot-toast";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "Green Cart",
  description: "E-commerce Grocery Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppContextProvider>
          <Toaster position="top-right" reverseOrder={false} />
          <ClientLayout>
            {children}
          </ClientLayout>
        </AppContextProvider>
      </body>
    </html>
  );
}
