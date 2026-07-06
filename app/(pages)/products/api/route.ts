 
import { Daum } from "@/interfaces";
import { NextResponse } from "next/server";


export async function GET() {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/products",
        { cache: "no-store" }
      );
      const { data }: { data: Daum[] } = await response.json();
    
    return NextResponse.json(data);
    
}