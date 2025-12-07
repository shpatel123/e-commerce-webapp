import connectDB from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import { getDataFromToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const userId = getDataFromToken(req);
        const { cartItems } = await req.json();

        if (!userId) {
            return NextResponse.json({ success: false, message: "User ID not found" }, { status: 401 });
        }

        if (cartItems === undefined || cartItems === null) {
            return NextResponse.json({ success: false, message: "CartItems is required" }, { status: 400 });
        }

        await User.findByIdAndUpdate(userId, { cartItems });
        return NextResponse.json({ success: true, message: "Cart Updated" });
    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
