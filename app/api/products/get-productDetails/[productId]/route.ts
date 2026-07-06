import { Daum } from "@/interfaces";
import { NextResponse } from "next/server"; 

export async function GET(
  request: Request,
  { params }: { params: { productId: string } }
) {
  const { productId } =await params;

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${productId}`
  );

  const { data }: { data: Daum } = await response.json();

  return NextResponse.json(data);
}