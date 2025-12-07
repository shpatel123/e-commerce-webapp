"use client";
import React, { useEffect, useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { toast } from "react-hot-toast";

const SellerPage = () => {
    const { isSeller, setIsSeller, axios, router } = useAppContext();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (isSeller) {
            router.push("/seller/add-product");
        }
    }, [isSeller, router]);

    const onLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await axios.post("/api/seller/login", { email, password });
            if (data.success) {
                setIsSeller(true);
                toast.success("Logged in successfully");
                router.push("/seller/add-product");
            } else {
                toast.error(data.message);
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    if (isSeller) {
        return <div className="flex items-center justify-center min-h-[80vh]">Loading dashboard...</div>;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 sm:px-0">
            <form
                onSubmit={onLogin}
                className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-96 rounded-lg shadow-xl border border-gray-200 bg-white"
            >
                <p className="text-2xl font-medium m-auto">
                    <span className="text-primary">Seller</span> Login
                </p>
                <div className="w-full">
                    <p>Email</p>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
                        type="email"
                        placeholder="Enter your email"
                        required
                    />
                </div>
                <div className="w-full">
                    <p>Password</p>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
                        type="password"
                        placeholder="Enter your password"
                        required
                    />
                </div>
                <button className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer mt-4">
                    Login
                </button>
            </form>
        </div>
    );
};

export default SellerPage;
