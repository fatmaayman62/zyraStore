"use server";

import { CheckedToken } from "@/components/ChechToken";

interface wishlist {
  status: string;
  message: string;
  data: string[];
}

export async function addToWishList(id: string) {
    const accessToken=await CheckedToken();
  
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      method: "POST",
      body: JSON.stringify({ productId: id }),
      headers: {
        token:accessToken?.token+'',
        "Content-Type": "application/json",
      },
    },
  );
  const data: wishlist = await response.json();

  return data;
}
