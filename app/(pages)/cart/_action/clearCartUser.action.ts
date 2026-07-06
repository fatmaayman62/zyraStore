 "use server"

import { CheckedToken } from "@/components/ChechToken";

export async function clearCartUser() {
    const accessToken=await CheckedToken();

          const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          method: "DELETE",
          headers: {
            token:accessToken?.token+'' },
        },
      );

      const data: { message: string } = await response.json();
  return data;
}

