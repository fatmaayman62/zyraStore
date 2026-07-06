import { BrandsPage } from "@/interfaces/brandsPage";
import { NextResponse } from "next/server";



export async function GET() {
      const response = await fetch(`${process.env.API_URL}/categories`);
      const data: BrandsPage = await response.json();

      return NextResponse.json(data);
    
}