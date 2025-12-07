"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Login from "@/components/Login";
import Footer from "@/components/Footer";

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();
    const isSellerPath = pathname.includes("seller");
    const { showUserLogin } = useAppContext();

    return (
        <div className="text-default min-h-screen text-gray-700 bg-white">
            {isSellerPath ? null : <Navbar />}
            {showUserLogin ? <Login /> : null}

            <div
                className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
            >
                {children}
            </div>
            {!isSellerPath && <Footer />}
        </div>
    );
};

export default ClientLayout;
