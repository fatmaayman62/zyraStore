import { CheckedToken } from "@/components/ChechToken";
import { ListOfHearts } from "@/interfaces/wishingList";
import { NextResponse } from "next/server";



export async function GET() {
    const accessToken=await CheckedToken();

          const response = await fetch(
            "https://ecommerce.routemisr.com/api/v1/wishlist",
            {
              method: "GET",
              headers: {
                token:accessToken?.token+'' },
            },
          );
    
          const data: ListOfHearts = await response.json();

          return NextResponse.json(data);
    
}