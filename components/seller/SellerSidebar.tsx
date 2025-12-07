import React from "react";
import { assets } from "@/assets/assets";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const SellerSidebar = () => {
    const pathname = usePathname();

    const sidebarLinks = [
        { name: "Add Product", path: "/seller/add-product", icon: assets.add_icon },
        { name: "Product List", path: "/seller/product-list", icon: assets.product_list_icon },
        { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
    ];

    return (
        <div className="md:w-64 w-16 border-r min-h-screen text-base border-gray-300 pt-4 flex flex-col bg-white">
            {sidebarLinks.map((item) => (
                <Link
                    href={item.path}
                    key={item.name}
                    className={`flex items-center py-3 px-4 gap-3 transition-all
            ${pathname === item.path
                            ? "border-r-4 md:border-r-[6px] bg-primary/10 border-primary text-primary"
                            : "hover:bg-gray-100/90 border-transparent"
                        }`}
                >
                    <Image src={item.icon} alt={item.name} className="w-7 h-7" />
                    <p className="md:block hidden text-center">{item.name}</p>
                </Link>
            ))}
        </div>
    );
};

export default SellerSidebar;
