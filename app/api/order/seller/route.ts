import connectDB from "@/lib/db";
import Order from "@/models/Order";
import Address from "@/models/Address";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectDB();
        // Ensure models are registered
        const _Address = Address;
        const _Product = Product;

        // TODO: Add admin auth check here (middleware or helper)

        const orders = await Order.find({
            $or: [{ paymentType: "COD" }, { isPaid: true }],
        })
            .populate("items.product address")
            .sort({ createdAt: -1 });

        return NextResponse.json({ success: true, orders });

    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
