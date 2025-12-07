import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { NextRequest, NextResponse } from "next/server";
import { getDataFromToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await connectDB();
        const userId = getDataFromToken(req);

        if (!userId) {
            return NextResponse.json({ success: false, message: "Not Authorized" }, { status: 401 });
        }

        const orders = await Order.find({
            userId,
            $or: [{ paymentType: "COD" }, { isPaid: true }],
        })
            .populate("items.product address")
            .sort({ createdAt: -1 });

        return NextResponse.json({ success: true, order: orders });

    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
