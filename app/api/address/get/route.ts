import connectDB from "@/lib/db";
import Address from "@/models/Address";
import { NextRequest, NextResponse } from "next/server";
import { getDataFromToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await connectDB();
        const userId = getDataFromToken(req);

        if (!userId) {
            return NextResponse.json({ success: false, message: "Not Authorized" }, { status: 401 });
        }

        const address = await Address.find({ userId });
        return NextResponse.json({ success: true, address });
    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
