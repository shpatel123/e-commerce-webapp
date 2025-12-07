import connectDB from "@/lib/db";
import Product from "@/models/Product";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const { id, inStock } = await req.json();
        await Product.findByIdAndUpdate(id, { inStock });
        return NextResponse.json({ success: true, message: "Stock Updated" });
    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
