"use client";
import React, { useContext, useState } from "react";
import { HiShoppingCart } from "react-icons/hi";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { Spinner } from "../ui/spinner"; 
import { CartContext } from "../Context/CartContext";
import { addToAction } from "@/app/(pages)/products/_action/addToCart.action";
import { useSession } from "next-auth/react"; 
import { useRouter } from "next/navigation";
function AddToCart({ id }: { id: string }) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const context = useContext(CartContext);
  const { status }=useSession();
  const router=useRouter();
  if (!context) return null;
  const { setCartProducts } = context;

  async function AdditionProduct(): Promise<void> {
    if(status=="authenticated"){
      try {
        setIsLoading(true);
        const data = await addToAction(id);
        // await getCart();
        if (data?.status === "success") {
          setCartProducts(data);
          toast.success("Added Successfully!");
        }
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      } 
    }else{
      router.push('/login')
    }
  }
  return (
    <Button
      className="w-full mt-3 bg-blue-500 text-white flex items-center gap-3 relative overflow-hidden"
      onClick={() => AdditionProduct()}
    >
      {isLoading ? <Spinner /> : <HiShoppingCart />} Add To Cart
      {isLoading && <p className="absolute inset-0 bg-black/20"></p>}
    </Button>
  );
}

export default AddToCart;
