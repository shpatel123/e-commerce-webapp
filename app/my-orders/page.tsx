"use client";
import React, { useEffect, useState } from "react";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";

const MyOrders = () => {
    const [myOrders, setMyOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const { currency, axios, user } = useAppContext();

    const fetchMyOrders = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get("/api/order/user");

            if (data.success) {
                setMyOrders(data.order || data.orders || []);
            }
        } catch (error) {
            console.log("Error fetching orders:", error);
            setMyOrders([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchMyOrders();
        }
    }, [user]);

    if (loading) {
        return (
            <div className="mt-16 pb-16">
                <p>Loading orders...</p>
            </div>
        );
    }

    return (
        <div className="mt-16 pb-16">
            <div className="flex flex-col items-end w-max mb-8">
                <p className="text-2xl font-medium uppercase">My Orders</p>
                <div className="w-16 h-0.5 bg-primary rounded-full"></div>
            </div>

            {myOrders.length === 0 ? (
                <p className="text-gray-500 mb-4">No orders found.</p>
            ) : (
                myOrders.map((order, index) => (
                    <div key={order._id || index} className="border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl">
                        <p className="flex justify-between md:items-center text-gray-400 md:font-medium max-md:flex-col">
                            <span>OrderId : {order._id}</span>
                            <span>Payment : {order.paymentType}</span>
                            <span>
                                Total Amount : {currency}
                                {order.amount}
                            </span>
                        </p>
                        {order.items.map((item: any, itemIndex: number) => (
                            <div
                                className={`relative bg-white text-gray-500/70 ${order.items.length !== itemIndex + 1 && "border-b"
                                    } border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl`}
                                key={item._id || itemIndex}
                            >
                                <div className="flex items-center mb-4 md:mb-0">
                                    <div className="bg-primary/10 p-4 rounded-lg">
                                        {item.product?.image?.[0] && (
                                            <Image
                                                src={item.product.image[0]}
                                                alt={item.product.name}
                                                className="w-16 h-16 object-cover"
                                                width={64}
                                                height={64}
                                            />
                                        )}
                                    </div>
                                    <div className="ml-4">
                                        <h2 className="text-xl font-medium text-gray-800">
                                            {item.product?.name || 'Unknown Product'}
                                        </h2>
                                        <p>Category: {item.product?.category || 'Unknown'}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center md:ml-8 mb-4 md:mb-0">
                                    <p>Quantity: {item.quantity || "1"}</p>
                                    <p>Status: {order.status}</p>
                                    <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <p className="text-primary text-lg font-medium">
                                    Amount: {currency}
                                    {(item.product?.offerPrice || 0) * (item.quantity || 1)}
                                </p>
                            </div>
                        ))}
                    </div>
                ))
            )}
        </div>
    );
};

export default MyOrders;
