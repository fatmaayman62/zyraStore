"use server";

import { CheckedToken } from "@/components/ChechToken";
import { responseCartPostitem } from "@/interfaces"; 

 


export async function addToAction(id: string) {
  
  const accessToken=await CheckedToken();
 console.log(accessToken)
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "POST",
    body: JSON.stringify({ productId: id }),
    headers: {
      token:accessToken!.token+'',
      "Content-Type": "application/json",
    },
  });
  const data: responseCartPostitem = await response.json();
  return data;
}
