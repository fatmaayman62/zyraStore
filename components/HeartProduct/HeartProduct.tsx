"use client";

import { useContext, useEffect, useState } from "react";
import { IoMdHeart } from "react-icons/io";
import { CartContext } from "../Context/CartContext";
import { ListOfHearts } from "@/interfaces/wishingList";
import { addToWishList } from "@/app/(pages)/wishlist/_action/addToWishList.action";
import { removeFromWishList } from "@/app/(pages)/wishlist/_action/removeFromWishList.action";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

function HeartProduct({ id }: { id: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [changeHeart, setChangeHeart] = useState(false);
    const { status } = useSession();
      const router=useRouter();
    

  const context = useContext(CartContext);
  if (!context) {
    throw new Error("CartContext must be used inside CartContextProvider");
  }

  const { washingListContainer, setWashingListContainer ,getWashingList} = context;

  // 🔄 Sync heart with wishlist
  useEffect(() => {
  chekedItem();
  }, [washingListContainer?.data]);

  function chekedItem(){
        if (washingListContainer?.data) {
      const exists = washingListContainer.data.some(
        (item) => (typeof item !== "string" && item.id === id)||item===id,
      );
      setChangeHeart(exists);
    }
  }

  async function postWish() {
    if(status=="authenticated"){

      if (isLoading) return; // 🚫 prevent double click
  
      try {
        setIsLoading(true);
  
        if (changeHeart) {
          const data = await removeFromWishList(id);
  
          if (data?.status === "success") {
            const formatted: ListOfHearts = {
              status: data.status,
              count: data.data.length,
              data: data.data,
            };
  
            setWashingListContainer(formatted);
            // setChangeHeart(false);
          }
        } else {
          // 🟢 Add
          const data = await addToWishList(id);
  
          if (data?.status === "success") {
            const formatted: ListOfHearts = {
              status: data.status,
              count: data.data.length,
              data: data.data,
            };
  
            setWashingListContainer(formatted);
            // setChangeHeart(true);
          }
        }
      } catch (error) {
        console.log("Wishlist Error:", error);
      } finally {
        setIsLoading(false);
      }
    }else{
      router.push("/login");
    }
  }

  return (
    <span className="cursor-pointer relative" onClick={postWish}>
      <IoMdHeart
        className={`text-2xl my-auto ${changeHeart ? "text-red-600" : ""}`}
      />

      {isLoading && <span className="absolute inset-0 cursor-not-allowed" />}
    </span>
  );
}

export default HeartProduct;
