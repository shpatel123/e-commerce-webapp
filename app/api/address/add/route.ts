import connectDB from "@/lib/db";
import Address from "@/models/Address";
import { NextRequest, NextResponse } from "next/server";
import { getDataFromToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const userId = getDataFromToken(req);

        if (!userId) {
            return NextResponse.json({ success: false, message: "Not Authorized" }, { status: 401 });
        }

        const { address } = await req.json();
        await Address.create({ ...address, userId });

        return NextResponse.json({ success: true, message: "Address added successfully" });
    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
