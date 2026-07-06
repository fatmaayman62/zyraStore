import { CheckedToken } from "@/components/ChechToken";
import { ListOfHearts } from "@/interfaces/wishingList";



export async function removeFromWishList(id:string) {
    const accessToken=await CheckedToken();

          const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/wishlist/" + id,
        {
          method: "DELETE",
          headers: {
            token:accessToken?.token+''   },
        },
      );

      const data:ListOfHearts = await response.json();

      return data;
    
}