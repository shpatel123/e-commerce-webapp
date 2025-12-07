import connectDB from "@/lib/db";
import Product from "@/models/Product";
import connectCloudinary from "@/lib/cloudinary";
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        await connectCloudinary();

        const formData = await req.formData();
        const productDataString = formData.get('productData') as string;

        if (!productDataString) {
            return NextResponse.json({ success: false, message: "Missing product data" }, { status: 400 });
        }

        const productData = JSON.parse(productDataString);
        const images = formData.getAll('images') as File[];

        let imagesUrl = await Promise.all(
            images.map(async (item) => {
                const arrayBuffer = await item.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                return new Promise<string>((resolve, reject) => {
                    cloudinary.uploader.upload_stream(
                        { resource_type: "image" },
                        (error, result) => {
                            if (error) reject(error);
                            else resolve(result!.secure_url);
                        }
                    ).end(buffer);
                });
            })
        );

        await Product.create({ ...productData, image: imagesUrl });
        return NextResponse.json({ success: true, message: "Product Added" });

    } catch (error: any) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
