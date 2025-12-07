"use client";
import React, { useEffect, useState } from "react";
import { useAppContext } from "@/context/AppContext";
import ProductCard from "@/components/ProductCard";

const AllProducts = () => {
    const { products, searchQuery } = useAppContext();
    const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

    useEffect(() => {
        let result = [...products];

        // Filter by search query
        if (searchQuery?.length > 0) {
            result = result.filter(
                (product: any) =>
                    product.name &&
                    product.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Sort by price
        result.sort((a, b) => {
            if (sortOrder === "asc") {
                return a.offerPrice - b.offerPrice;
            } else {
                return b.offerPrice - a.offerPrice;
            }
        });

        setFilteredProducts(result);
    }, [products, searchQuery, sortOrder]);

    return (
        <div className="mt-16 flex flex-col">
            <div className="flex flex-col md:flex-row items-center justify-between w-full px-10 mb-6">
                <div className="flex flex-col items-end w-max mb-4 md:mb-0">
                    <p className="text-2xl font-medium uppercase">All products</p>
                    <div className="w-16 h-0.5 bg-primary rounded-full"></div>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-gray-600">Sort by Price:</span>
                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                        className="border border-gray-300 rounded px-2 py-1 outline-none text-sm cursor-pointer"
                    >
                        <option value="desc">High to Low</option>
                        <option value="asc">Low to High</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pl-10">
                {filteredProducts
                    .filter((product: any) => product.inStock)
                    .map((product: any, index: number) => (
                        <ProductCard key={index} product={product} />
                    ))}
                {filteredProducts.length === 0 && (
                    <p className="col-span-full text-center text-gray-500 mt-10">No products found.</p>
                )}
            </div>
        </div>
    );
};

export default AllProducts;
