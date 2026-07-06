 
import { UserOrders } from "@/interfaces/orders";
import { NextResponse } from "next/server";


export async function GET() {
      const response=await fetch('https://ecommerce.routemisr.com/api/v1/orders/user/6991c9f11727b1f696bcf24d');
      const orders:UserOrders=await response.json();

      return NextResponse.json(orders);
    
}