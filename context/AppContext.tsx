"use client";
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import axios from "axios";

// Constants
// You might want to move this to a separate file or env variable
const CURRENCY = process.env.NEXT_PUBLIC_CURRENCY || "$";

interface AppContextType {
    user: any;
    setUser: React.Dispatch<any>;
    isSeller: boolean;
    setIsSeller: React.Dispatch<React.SetStateAction<boolean>>;
    showUserLogin: boolean;
    setShowUserLogin: React.Dispatch<React.SetStateAction<boolean>>;
    products: any[];
    currency: string;
    cartItem: any;
    addToCart: (itemId: string) => Promise<void>;
    updateCartItem: (itemId: string, quantity: number) => Promise<void>;
    removeFromCart: (itemId: string) => Promise<void>;
    searchQuery: string;
    setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
    getCartAmount: () => number;
    getCartCount: () => number;
    fetchProducts: () => Promise<void>;
    setCartItem: React.Dispatch<any>;
    router: any;
    axios: any;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [isSeller, setIsSeller] = useState(false);
    const [showUserLogin, setShowUserLogin] = useState(false);
    const [products, setProducts] = useState<any[]>([]);
    const [cartItem, setCartItem] = useState<any>({});
    const [searchQuery, setSearchQuery] = useState("");

    // Setup axios defaults
    useEffect(() => {
        axios.defaults.withCredentials = true;
        // In Next.js, we can just use relative paths for internal API
    }, []);

    const fetchSeller = async () => {
        try {
            const { data } = await axios.get("/api/seller/is-auth");
            if (data.success) {
                setIsSeller(true);
            } else {
                setIsSeller(false);
            }
        } catch {
            setIsSeller(false);
        }
    };

    const fetchUser = async () => {
        try {
            const { data } = await axios.get("/api/user/is-auth");
            if (data.success) {
                setUser(data.user);
                setCartItem(data.user.cartItems || {});
            }
        } catch (error) {
            setUser(null);
            setCartItem({});
        }
    };

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get("/api/product/list");
            if (data.success) {
                setProducts(data.products);
            } else {
                toast.error(data.message);
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || error.message || "Something went wrong");
        }
    };

    const updateCartInDB = async (cartData: any) => {
        if (!user) return;
        try {
            const { data } = await axios.post("/api/cart/update", {
                cartItems: cartData,
            });
            if (!data.success) {
                toast.error(data.message);
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || error.message || "Something went wrong");
        }
    };

    const addToCart = async (itemId: string) => {
        let cartData = structuredClone(cartItem || {});
        if (cartData[itemId]) {
            cartData[itemId] += 1;
        } else {
            cartData[itemId] = 1;
        }

        setCartItem(cartData);
        toast.success("Added to Cart");

        if (user) {
            await updateCartInDB(cartData);
        }
    };

    const updateCartItem = async (itemId: string, quantity: number) => {
        let cartData = structuredClone(cartItem || {});
        if (quantity <= 0) {
            delete cartData[itemId];
        } else {
            cartData[itemId] = quantity;
        }
        setCartItem(cartData);
        toast.success("Cart Updated");

        if (user) {
            await updateCartInDB(cartData);
        }
    };

    const removeFromCart = async (itemId: string) => {
        let cartData = structuredClone(cartItem || {});
        if (cartData[itemId]) {
            cartData[itemId] -= 1;
            if (cartData[itemId] === 0) {
                delete cartData[itemId];
            }
        }
        setCartItem(cartData);
        toast.success("Remove from Cart");

        if (user) {
            await updateCartInDB(cartData);
        }
    };

    const getCartCount = () => {
        let totalCount = 0;
        if (cartItem) {
            for (const item in cartItem) {
                totalCount += cartItem[item];
            }
        }
        return totalCount;
    };

    const getCartAmount = () => {
        let totalAmount = 0;
        if (cartItem) {
            for (const items in cartItem) {
                let itemInfo = products.find((product) => product._id === items);
                if (itemInfo && cartItem[items] > 0) {
                    totalAmount += itemInfo.offerPrice * cartItem[items];
                }
            }
        }
        return Math.floor(totalAmount * 100) / 100;
    };

    useEffect(() => {
        fetchUser();
        fetchSeller();
        fetchProducts();
    }, []);

    const value = {
        user,
        setUser,
        isSeller,
        setIsSeller,
        showUserLogin,
        setShowUserLogin,
        products,
        currency: CURRENCY,
        cartItem,
        addToCart,
        updateCartItem,
        removeFromCart,
        searchQuery,
        setSearchQuery,
        getCartAmount,
        getCartCount,
        fetchProducts,
        setCartItem,
        router,
        axios
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppContextProvider');
    }
    return context;
};
