"use client";
import React, { useEffect, useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { assets } from "@/assets/assets";
import toast from "react-hot-toast";
import Image from "next/image";

const Cart = () => {
    const {
        products,
        currency,
        cartItem,
        removeFromCart,
        getCartCount,
        updateCartItem,
        router,
        getCartAmount,
        axios,
        user,
        setCartItem, // Used to clear cart
    } = useAppContext();

    const [cartArray, setCartArray] = useState<any[]>([]);
    const [addresses, setAddresses] = useState<any[]>([]);
    const [showAddress, setShowAddress] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState<any>(null);
    const [paymentOption, setPaymentOption] = useState("COD");

    const getCart = () => {
        let tempArray = [];
        for (const key in cartItem) {
            const product = products.find((item) => item._id === key);
            if (product) {
                // We create a new object to avoid mutating state directly, though finding returns reference
                // but here we are pushing to tempArray. Best to clone if modifying.
                let productClone = { ...product };
                productClone.quantity = cartItem[key];
                tempArray.push(productClone);
            }
        }
        setCartArray(tempArray);
    };

    const getUserAddress = async () => {
        try {
            const { data } = await axios.get("/api/address/get"); // GET request now, userId from token
            if (data.success) {
                setAddresses(data.address);
                if (data.address.length > 0) {
                    setSelectedAddress(data.address[0]);
                } else {
                    toast.error("No addresses found. Please add an address.");
                }
            } else {
                toast.error(data.message);
            }
        } catch (error: any) {
            toast.error(
                error.response?.data?.message || error.message || "Something went wrong"
            );
        }
    };

    const placeOrder = async () => {
        try {
            if (!selectedAddress) {
                return toast.error("Please select an address");
            }
            if (paymentOption === "COD") {
                const { data } = await axios.post("/api/order/cod", {
                    items: cartArray.map((item) => ({
                        product: item._id,
                        quantity: item.quantity,
                    })),
                    address: selectedAddress._id,
                });
                if (data.success) {
                    toast.success(data.message);
                    setCartItem({});
                    router.push("/my-orders");
                } else {
                    toast.error(data.message);
                }
            } else {
                toast.error("Online payment not implemented in this demo");
            }
        } catch (error: any) {
            toast.error(
                error.response?.data?.message || error.message || "Something went wrong"
            );
        }
    };

    useEffect(() => {
        if (products.length > 0 && cartItem) {
            getCart();
        }
    }, [products, cartItem]);

    useEffect(() => {
        if (user) {
            getUserAddress();
        }
    }, [user]);

    if (!user && products.length > 0) {
        // Allow viewing cart but maybe prompt login for address/checkout?
        // Original code checked user for address fetch.
        // If not logged in, user object is null.
    }

    return products.length > 0 && cartItem && cartArray.length > 0 ? (
        <div className="flex flex-col md:flex-row mt-16">
            <div className="flex-1 max-w-4xl">
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart{" "}
                    <span className="text-sm text-primary">{getCartCount()} Items</span>
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
                    <p className="text-left">Product Details</p>
                    <p className="text-center">Subtotal</p>
                    <p className="text-center">Action</p>
                </div>

                {cartArray.map((product, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
                    >
                        <div className="flex items-center md:gap-6 gap-3">
                            <div
                                onClick={() => {
                                    router.push(
                                        `/products/${product.category.toLowerCase()}/${product._id}`
                                    );
                                }}
                                className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded"
                            >
                                <Image
                                    className="max-w-full h-full object-cover"
                                    src={product.image[0]}
                                    width={100}
                                    height={100}
                                    alt={product.name}
                                />
                            </div>
                            <div>
                                <p className="hidden md:block font-semibold">{product.name}</p>
                                <div className="font-normal text-gray-500/70">
                                    <p>
                                        weight: <span>{product.size || "N/A"}</span>
                                    </p>
                                    <div className="flex items-center">
                                        <p>Qty:</p>
                                        <select
                                            onChange={(e) =>
                                                updateCartItem(product._id, Number(e.target.value))
                                            }
                                            value={cartItem[product._id]}
                                            className="outline-none"
                                        >
                                            {Array(
                                                cartItem[product._id] > 9 ? cartItem[product._id] : 9
                                            )
                                                .fill("")
                                                .map((_, index) => (
                                                    <option key={index} value={index + 1}>
                                                        {index + 1}
                                                    </option>
                                                ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-center">
                            {currency}
                            {product.offerPrice * product.quantity}
                        </p>
                        <button
                            onClick={() => removeFromCart(product._id)}
                            className="cursor-pointer mx-auto"
                        >
                            <Image
                                src={assets.remove_icon}
                                alt="remove"
                                className="inline-block w-6 h-6"
                            />
                        </button>
                    </div>
                ))}

                <button
                    onClick={() => {
                        router.push("/products");
                    }}
                    className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium"
                >
                    <Image
                        className="group-hover:-translate-x-1 transition"
                        src={assets.arrow_right_icon_colored}
                        alt="arrow"
                    />
                    Continue Shopping
                </button>
            </div>

            <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
                <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
                <hr className="border-gray-300 my-5" />
                <div className="mb-6">
                    <p className="text-sm font-medium uppercase">Delivery Address</p>
                    <div className="relative flex justify-between items-start mt-2">
                        <p className="text-gray-500">
                            {selectedAddress
                                ? `${selectedAddress.firstName} ${selectedAddress.lastName}, ${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country} - ${selectedAddress.zipcode}`
                                : "No address found"}
                        </p>
                        <button
                            onClick={() => setShowAddress(!showAddress)}
                            className="text-primary hover:underline cursor-pointer"
                        >
                            Change
                        </button>
                        {showAddress && (
                            <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-10">
                                {addresses.length > 0 ? (
                                    addresses.map((address, index) => (
                                        <p
                                            key={index}
                                            onClick={() => {
                                                setSelectedAddress(address);
                                                setShowAddress(false);
                                            }}
                                            className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
                                        >
                                            {address.firstName} {address.lastName}, {address.street},{" "}
                                            {address.city}, {address.state}, {address.country}
                                        </p>
                                    ))
                                ) : (
                                    <p className="text-gray-500 p-2">No addresses available</p>
                                )}
                                <p
                                    onClick={() => router.push("/add-address")}
                                    className="text-primary text-center cursor-pointer p-2 hover:underline"
                                >
                                    Add address
                                </p>
                            </div>
                        )}
                    </div>

                    <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

                    <select
                        onChange={(e) => setPaymentOption(e.target.value)}
                        className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
                    >
                        <option value="COD">Cash On Delivery</option>
                        <option value="Online">Online Payment</option>
                    </select>
                </div>

                <hr className="border-gray-300" />

                <div className="text-gray-500 mt-4 space-y-2">
                    <p className="flex justify-between">
                        <span>Price</span>
                        <span>
                            {currency}
                            {getCartAmount()}
                        </span>
                    </p>
                    <p className="flex justify-between">
                        <span>Shipping Fee</span>
                        <span className="text-green-600">Free</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Tax (2%)</span>
                        <span>
                            {currency}
                            {(getCartAmount() * 2) / 100}
                        </span>
                    </p>
                    <p className="flex justify-between text-lg font-medium mt-3">
                        <span>Total Amount:</span>
                        <span>
                            {currency}
                            {getCartAmount() + (getCartAmount() * 2) / 100}
                        </span>
                    </p>
                </div>

                <button
                    onClick={placeOrder}
                    disabled={!user}
                    className="w-full py-3 mt-6 cursor-pointer bg-primary text-white font-medium hover:bg-primary-dull transition disabled:bg-gray-400"
                >
                    {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
                </button>
            </div>
        </div>
    ) : (
        <div className="mt-16 text-center">
            <p className="text-xl">Your cart is empty.</p>
            <button
                onClick={() => {
                    router.push("/products");
                }}
                className="group cursor-pointer flex items-center justify-center mt-8 gap-2 text-primary font-medium w-full"
            >
                Continue Shopping
            </button>
        </div>
    );
};

export default Cart;
