"use client";
import React from "react";
import { useAppContext } from "@/context/AppContext";
import SellerSidebar from "@/components/seller/SellerSidebar";
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/assets/assets";
import { toast } from "react-hot-toast";
import { usePathname } from "next/navigation";

export default function SellerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isSeller, setIsSeller, axios, router } = useAppContext();
    const pathname = usePathname();

    const logout = async () => {
        try {
            const { data } = await axios.get("/api/seller/logout");
            if (data.success) {
                setIsSeller(false);
                toast.success("Logged out successfully");
                router.push("/");
            } else {
                toast.error(data.message);
            }
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    if (!isSeller) {
        if (pathname !== "/seller" && pathname !== "/seller/") {
            // Prevent infinite redirect loop if already on login
            // But since we are client-side, we should just redirect once
            router.push("/seller");
            return <div className="flex items-center justify-center min-h-screen">Redirecting to login...</div>;
        }
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white fixed top-0 w-full z-10">
                <Link href="/">
                    <Image className="h-9 w-auto" src={assets.logo} alt="logo" />
                </Link>
                <div className="flex items-center gap-5 text-gray-500">
                    <p>Hi! Admin</p>
                    <button
                        onClick={logout}
                        className="border rounded-full text-sm px-4 py-1 hover:bg-gray-100 transition"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Sidebar + Content */}
            <div className="flex pt-[60px]">
                <div className="fixed left-0 top-[60px] bottom-0 z-10">
                    <SellerSidebar />
                </div>
                <div className="flex-1 ml-16 md:ml-64 p-4 md:p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}
