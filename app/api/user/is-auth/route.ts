import connectDB from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import { getDataFromToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        // Since we don't have middleware protecting this yet, we manually check token
        const userId = getDataFromToken(req);
        if (!userId) {
            return NextResponse.json({ success: false, message: "Not Authorized" }, { status: 401 });
        }

        await connectDB();
        const user = await User.findById(userId).select("-password");

        return NextResponse.json({
            success: true,
            user,
        });

    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 401 });
    }
}
