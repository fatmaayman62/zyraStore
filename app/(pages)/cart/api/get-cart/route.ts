import { CheckedToken } from "@/components/ChechToken"; 
import { responseCartPostitem } from "@/interfaces";
import { NextResponse } from "next/server";


export async function GET() {
    const accessToken=await CheckedToken();

          const response = await fetch(
            "https://ecommerce.routemisr.com/api/v1/cart",
            {
              method: "GET",
              headers: {
                token:accessToken?.token+''  },
            },
          );
    
          const data: responseCartPostitem = await response.json();
          return NextResponse.json(data);
}