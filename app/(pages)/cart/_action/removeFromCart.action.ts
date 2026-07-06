"use server"

import { CheckedToken } from "@/components/ChechToken";
import { responseCartPostitem } from "@/interfaces";

 

export async function removeFromCart(id:string) {
    const accessToken=await CheckedToken();

          const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/cart/" + id,
        {
          method: "DELETE",
          headers: {
            token:accessToken?.token+'' },
        },
      );

      const data: responseCartPostitem = await response.json();

  return data;
}

 