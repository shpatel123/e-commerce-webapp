import { NextRequest, NextResponse } from "next/server";
import { getDataFromSellerToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        const email = getDataFromSellerToken(req);
        if (email) {
            return NextResponse.json({ success: true });
        } else {
            return NextResponse.json({ success: false, message: "Not Authorized" }, { status: 401 });
        }
    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 401 });
    }
}
