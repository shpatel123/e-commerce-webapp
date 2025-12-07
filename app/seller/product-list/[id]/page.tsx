"use client";
import React, { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import { useAppContext } from "@/context/AppContext";
import toast from "react-hot-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";

const categories = [
    { path: "Vegetables", name: "Vegetables" },
    { path: "Fruits", name: "Fruits" },
    { path: "Drinks", name: "Drinks" },
    { path: "Instant", name: "Instant" },
    { path: "Dairy", name: "Dairy" },
    { path: "Bakery", name: "Bakery" },
    { path: "Grains", name: "Grains" },
];

const EditProduct = ({ params }: { params: Promise<{ id: string }> }) => {
    // Unwrap params using React.use() for Next.js 15+ compatibility
    const { id } = React.use(params);
    const router = useRouter();
    const { axios } = useAppContext();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [offerPrice, setOfferPrice] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`/api/product/${id}`);
                if (data.success && data.product) {
                    const p = data.product;
                    setName(p.name);
                    setDescription(Array.isArray(p.description) ? p.description.join("\n") : p.description);
                    setCategory(p.category);
                    setPrice(p.price);
                    setOfferPrice(p.offerPrice);
                } else {
                    toast.error("Product not found");
                    router.push("/seller/product-list");
                }
            } catch (error: any) {
                toast.error("Failed to fetch product details");
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchProduct();
    }, [id, axios, router]);

    const onSubmitHandle = async (event: React.FormEvent) => {
        event.preventDefault();
        try {
            const productData = {
                name,
                description: description.split("\n"),
                category,
                price,
                offerPrice,
            };

            const { data } = await axios.put(`/api/product/${id}`, productData);

            if (data.success) {
                toast.success(data.message);
                router.push("/seller/product-list");
            } else {
                toast.error(data.message);
            }
        } catch (error: any) {
            toast.error(
                error.response?.data?.message || error.message || "Something went wrong"
            );
        }
    };

    if (loading) return <div className="p-10">Loading product details...</div>;

    return (
        <div className="flex-1 min-h-screen flex flex-col justify-between">
            <form
                onSubmit={onSubmitHandle}
                className="md:p-10 p-4 space-y-5 max-w-lg"
            >
                <h1 className="text-xl font-medium">Edit Product</h1>

                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">
                        Product Name
                    </label>
                    <input
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                        id="product-name"
                        type="text"
                        placeholder="Type here"
                        className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
                        required
                    />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label
                        className="text-base font-medium"
                        htmlFor="product-description"
                    >
                        Product Description
                    </label>
                    <textarea
                        onChange={(e) => setDescription(e.target.value)}
                        value={description}
                        id="product-description"
                        rows={4}
                        className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
                        placeholder="Type here"
                    ></textarea>
                </div>
                <div className="w-full flex flex-col gap-1">
                    <label className="text-base font-medium" htmlFor="category">
                        Category
                    </label>
                    <select
                        onChange={(e) => setCategory(e.target.value)}
                        value={category}
                        id="category"
                        className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map((item, index) => (
                            <option key={index} value={item.path}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex items-center gap-5 flex-wrap">
                    <div className="flex-1 flex flex-col gap-1 w-32">
                        <label className="text-base font-medium" htmlFor="product-price">
                            Product Price
                        </label>
                        <input
                            onChange={(e) => setPrice(e.target.value)}
                            value={price}
                            id="product-price"
                            type="number"
                            placeholder="0"
                            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
                            required
                        />
                    </div>
                    <div className="flex-1 flex flex-col gap-1 w-32">
                        <label className="text-base font-medium" htmlFor="offer-price">
                            Offer Price
                        </label>
                        <input
                            onChange={(e) => setOfferPrice(e.target.value)}
                            value={offerPrice}
                            id="offer-price"
                            type="number"
                            placeholder="0"
                            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
                            required
                        />
                    </div>
                </div>

                <div className="flex gap-4">
                    <button type="submit" className="px-8 py-2.5 bg-primary text-white font-medium rounded cursor-pointer hover:bg-primary-dull transition">
                        SAVE CHANGES
                    </button>
                    <button
                        type="button"
                        onClick={() => router.push("/seller/product-list")}
                        className="px-8 py-2.5 bg-gray-200 text-gray-700 font-medium rounded cursor-pointer hover:bg-gray-300 transition"
                    >
                        CANCEL
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditProduct;
