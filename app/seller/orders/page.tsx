"use client";
import React, { useEffect, useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { assets } from "@/assets/assets";
import toast from "react-hot-toast";
import Image from "next/image";

const Orders = () => {
    const { currency, axios } = useAppContext();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get("/api/order/seller");

            if (data.success) {
                const ordersData = data.orders || [];
                setOrders(ordersData);
            } else {
                toast.error(data.message);
                setOrders([]);
            }
        } catch (error: any) {
            toast.error(
                error.response?.data?.message || error.message || "Something went wrong"
            );
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading orders...</div>;
    }

    return (
        <div className="flex-1 min-h-screen py-4 md:py-10">
            <div className="w-full">
                <h2 className="pb-4 text-lg font-medium">Orders List</h2>

                {orders.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 bg-white rounded-md border border-gray-200">
                        No orders found.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order, index) => (
                            <div
                                key={order._id || index}
                                className="flex flex-col md:flex-row gap-5 justify-between p-5 bg-white rounded-md border border-gray-200 shadow-sm"
                            >
                                <div className="flex gap-4 items-start">
                                    <div className="w-12 h-12 relative flex-shrink-0">
                                        <Image
                                            src={assets.box_icon}
                                            alt="boxIcon"
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                    <div>
                                        {Array.isArray(order.items) && order.items.map((item: any, itemIndex: number) => (
                                            <p key={item._id || itemIndex} className="text-sm font-medium text-gray-800">
                                                {item.product?.name || 'Unknown Product'} <span className="text-primary font-bold">x {item.quantity}</span>
                                            </p>
                                        ))}
                                        <p className="mt-2 text-sm font-semibold text-gray-700">
                                            {order.address?.firstName} {order.address?.lastName}
                                        </p>
                                        <div className="text-xs text-gray-500 mt-1">
                                            <p>{order.address?.street}, {order.address?.city}</p>
                                            <p>{order.address?.state}, {order.address?.zipcode} {order.address?.country}</p>
                                            <p>{order.address?.phone}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col justify-between text-sm text-gray-600 gap-2 min-w-[150px]">
                                    <p><span className="font-medium">Items:</span> {order.items?.length || 0}</p>
                                    <p><span className="font-medium">Method:</span> {order.paymentMethod || order.paymentType || 'COD'}</p>
                                    <p><span className="font-medium">Payment:</span> {order.payment ? "Paid" : "Pending"}</p>
                                    <p><span className="font-medium">Date:</span> {order.date ? new Date(order.date).toLocaleDateString() : 'N/A'}</p>
                                </div>

                                <div className="text-lg font-bold text-gray-800 md:text-right">
                                    {currency}{order.amount}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
