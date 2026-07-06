"use client";

import { CartContext } from "@/components/Context/CartContext";
import { Spinner } from "@/components/ui/spinner"; 
import Image from "next/image";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { IoTrashOutline } from "react-icons/io5"; 
import { removeFromWishList } from "./_action/removeFromWishList.action";

function WishList() {
  const context = useContext(CartContext);
  const [dislikeId, setDislikeId] = useState<string | null>(null);
  
 
  
  if (!context) {
      throw new Error("CartContext must be used inside CartContextProvider");
    }
    const { washingListContainer,setWashingListContainer,getWashingList,loadingWish } = context; 

    // ✅ FIX: Move the conditional getCart call to useEffect
    const items = washingListContainer?.data || [];
    useEffect(() => {
        if(items&&typeof items[0] === "string")getWashingList();
    }, [items]); // Add dependencies
  


  async function dislikeItem(id: string): Promise<void> {
    try {
      setDislikeId(id);
      const data=await removeFromWishList(id);
      if (data?.status == "success") {
        setWashingListContainer(data);
        console.log(data)
        toast.success("Deleted Successfully!");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setDislikeId(null);
    }
  }
  return (loadingWish?<div className="min-h-screen flex items-center justify-center gap-1"><Spinner /><span>Loading...</span></div>:
    <section>
      <h1>My <span className="text-blue-500">Wishlist</span></h1>

      {
      items?.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl">Your wishlist is empty 💔</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items?.map(
            (item) =>
              typeof item === "object" && (
                <div
                  key={item?._id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-52 w-full mb-4">
                    <Image
                      src={item?.imageCover}
                      alt={item?.title}
                      fill
                      className="object-cover rounded-xl"
                    /> 
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1">
                    <h2 className="font-semibold text-lg mb-1">
                      {item?.title?.split(" ", 3).join(" ")}
                    </h2>

                    <p className="text-sm text-gray-500 mb-3">
                      {item?.brand?.name} • {item?.category?.name}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-green-600 font-bold text-lg">
                        EGP {item?.price}
                      </span>
                    <span className="cursor-pointer text-red-600 text-xl flex items-center gap-1" onClick={()=>dislikeItem(item?.id)}>{item?.id==dislikeId&&<Spinner />}<IoTrashOutline /></span>

                    </div>
                  </div>
                </div>
              )
          )}
        </div>
      )}
    </section>
  );
}

export default WishList;