import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (req: NextRequest) => {
    try {
        const token = req.cookies.get("token")?.value || "";
        if (!token) {
            return null;
        }
        const decodedToken: any = jwt.verify(token, process.env.JWT_SECRET!);
        return decodedToken.id;
    } catch (error: any) {
        throw new Error(error.message);
    }
}

export const getDataFromSellerToken = (req: NextRequest) => {
    try {
        const token = req.cookies.get("sellerToken")?.value || "";
        if (!token) {
            return null;
        }
        // Seller token in original code stored { email }
        const decodedToken: any = jwt.verify(token, process.env.JWT_SECRET!);
        return decodedToken.email;
    } catch (error: any) {
        throw new Error(error.message);
    }
}

