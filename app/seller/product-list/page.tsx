"use client";
import React, { useEffect } from "react";
import { useAppContext } from "@/context/AppContext";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/assets/assets";

const ProductList = () => {
    const { products, currency, axios, fetchProducts } = useAppContext();

    // Fetch products on mount to ensure freshness
    useEffect(() => {
        fetchProducts();
    }, []);

    const toggleStock = async (id: string, inStock: boolean) => {
        try {
            const { data } = await axios.post("/api/product/stock", { id, inStock });
            if (data.success) {
                toast.success(data.message);
                fetchProducts(); // Refresh list to show updated status
            } else {
                toast.error(data.message);
            }
        } catch (error: any) {
            toast.error(
                error.response?.data?.message || error.message || "Something went wrong"
            );
        }
    };

    const deleteProduct = async (id: string) => {
        if (confirm("Are you sure you want to delete this product?")) {
            try {
                const { data } = await axios.delete(`/api/product/${id}`);
                if (data.success) {
                    toast.success(data.message);
                    fetchProducts();
                } else {
                    toast.error(data.message);
                }
            } catch (error: any) {
                toast.error(error.message);
            }
        }
    };

    return (
        <div className="flex-1 min-h-screen py-4 md:py-10 flex flex-col justify-between">
            <div className="w-full">
                <h2 className="pb-4 text-lg font-medium">All Products</h2>
                <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20 shadow-sm">
                    <table className="min-w-full text-left">
                        <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Product</th>
                                <th className="px-4 py-3 font-semibold">Category</th>
                                <th className="px-4 py-3 font-semibold hidden md:table-cell">
                                    Selling Price
                                </th>
                                <th className="px-4 py-3 font-semibold">In Stock</th>
                                <th className="px-4 py-3 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-600 divide-y divide-gray-200">
                            {products.map((product) => (
                                <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 flex items-center space-x-4">
                                        <div className="relative w-12 h-12 border border-gray-200 rounded overflow-hidden flex-shrink-0">
                                            {product.image?.[0] && (
                                                <Image
                                                    src={product.image[0]}
                                                    alt={product.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            )}
                                        </div>
                                        <span className="truncate max-w-[150px] md:max-w-xs font-medium text-gray-900">
                                            {product.name}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{product.category}</td>
                                    <td className="px-4 py-3 hidden md:table-cell font-medium text-gray-900">
                                        {currency}
                                        {product.offerPrice}
                                    </td>
                                    <td className="px-4 py-3">
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                onChange={() => toggleStock(product._id, !product.inStock)}
                                                checked={product.inStock}
                                                type="checkbox"
                                                className="sr-only peer"
                                            />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        </label>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Link
                                                href={`/seller/product-list/${product._id}`}
                                                className="text-white bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-xs"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => deleteProduct(product._id)}
                                                className="text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-xs"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {products.length === 0 && (
                        <div className="p-8 text-center text-gray-500">No products found.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductList;
