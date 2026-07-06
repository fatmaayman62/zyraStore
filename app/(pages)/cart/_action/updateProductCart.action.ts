"use server"

import { CheckedToken } from "@/components/ChechToken";
import { responseCartPostitem } from "@/interfaces";

 

export async function updateProductCart(id: string, count: number) {
    const accessToken=await CheckedToken();

          const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/cart/" + id,
        {
          method: "PUT",
          body: JSON.stringify({ count: count }),
          headers: {
            token:accessToken?.token+'',
            "Content-Type": "application/json",
          },
        },
      );

      const data: responseCartPostitem = await response.json();

  return data;
}
 