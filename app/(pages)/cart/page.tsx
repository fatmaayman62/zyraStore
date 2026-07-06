"use client";

import { CartContext } from "@/components/Context/CartContext";
import ProceedCheckOut from "@/components/ProceedCheckOut/ProceedCheckOut";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner"; 
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaRegTrashAlt } from "react-icons/fa";
import { removeFromCart } from "./_action/removeFromCart.action";
import { clearCartUser } from "./_action/clearCartUser.action";
import { updateProductCart } from "./_action/updateProductCart.action";
import { Product } from "@/interfaces/postitem";

function Cart() {
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [clearItems, setClearItems] = useState<boolean>(false);
  const [updateId, setUpdateId] = useState<string | null>(null);
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("CartContext must be used inside CartContextProvider");
  }

  const { cartProducts, setCartProducts, loading, getCart } = context;
  // ✅ FIX: Move the conditional getCart call to useEffect
  useEffect(() => {
    if (typeof cartProducts?.data?.products[0]?.product === "string") {
      getCart();
    }
  }, [cartProducts?.data?.products]); // Add dependencies

  async function removeItem(id: string): Promise<void> {
    try {
      setRemovingId(id);
      const data=await removeFromCart(id);
      if (data?.status == "success") {
        setCartProducts(data);
        toast.success("Deleted Successfully!");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setRemovingId(null);
    }
  }
  async function clearCart(): Promise<void> {
    try {
      setClearItems(true);
      
      const data=await clearCartUser();

      if (data?.message == "success") {
        setCartProducts((prev) => {
          if (!prev) return null;
          return {
            ...prev,
            numOfCartItems: 0,
            data: {
              ...prev.data,
              products: [], // نصفر المنتجات
              totalCartPrice: 0, // نصفر السعر الكلي
            },
          };
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setClearItems(false);
    }
  }

  async function updateItem(id: string, count: number): Promise<void> {
    try {
      setUpdateId(id);

      const data=await updateProductCart(id,count);

      if (data?.status == "success") {
        setCartProducts(data);
        toast.success("Updated Successfully!");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setUpdateId(null);
    }
  }

  return loading ||
    typeof cartProducts?.data?.products[0]?.product == "string" ? (
    <div className="min-h-screen flex justify-center items-center">
      <p className="flex gap-1 items-center">
        <Spinner />
        Loading...
      </p>
    </div>
  ) : cartProducts?.numOfCartItems != 0 ? (
    <>
      <h1>Shopping <span className="text-blue-500">Cart</span></h1>
      <div className="flex items-start flex-wrap md:flex-nowrap gap-6 my-8">
        <div className="w-full md:w-2/3 flex flex-col gap-4">
          {cartProducts?.data?.products?.map(
            (item:Product) =>
              typeof item.product === "object" &&
              item.product !== null && (
                <div key={item?.product?._id} className="flex justify-between">
                  <div className="flex gap-4 items-center w-full border-2 border-gray-200 p-4 rounded-2xl">
                    <figure className="h-30 w-30">
                      <Image
                        width={200}
                        height={200}
                        className="h-full w-full rounded-[10px]"
                        src={item?.product?.imageCover}
                        alt={item?.product?.title}
                      />
                    </figure>
                    <div className="w-full">
                      <h2 className="flex flex-col gap-1 sm:gap-0 sm:flex-row justify-between text-[18px] sm:text-xl ">
                        <span>
                          {item?.product?.title?.split(" ", 2).join(" ")}
                        </span>{" "}
                        <span>EGP {item?.price}</span>
                      </h2>
                      <p className="my-2 text-gray-400">
                        {item?.product?.brand?.name}.
                        {item?.product?.category?.name}
                      </p>

                      <div className="flex justify-between items-center">
                        <p className="flex gap-2 items-center">
                          <Button
                            className={"bg-white text-black"}
                            variant="outline"
                            onClick={() =>
                              typeof item.product === "object" &&
                              item.product !== null &&
                              updateItem(item?.product?.id, item?.count - 1)
                            }
                            disabled={item?.count == 1}
                          >
                            -
                          </Button>
                          {updateId == item?.product?.id ? (
                            <Spinner />
                          ) : (
                            <span>{item?.count}</span>
                          )}
                          <Button
                            className={"bg-white text-black"}
                            variant="outline"
                            onClick={() =>
                              typeof item.product === "object" &&
                              item.product !== null &&
                              updateItem(item?.product?.id, item?.count + 1)
                            }
                          >
                            +
                          </Button>
                        </p>

                        <button
                          disabled={removingId == item?.product?.id}
                          className="text-red-500 cursor-pointer flex items-center gap-1"
                          onClick={() =>
                            typeof item.product === "object" &&
                            item.product !== null &&
                            removeItem(item?.product?.id)
                          }
                        >
                          {removingId == item?.product?.id && <Spinner />}
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ),
          )}
        </div>

        <div className="w-full md:w-1/3">
          <div className=" border-2 border-gray-200 rounded-2xl p-4">
            <h2 className="pb-2">Order Summary</h2>
            <p className="flex justify-between items-center">
              <span className="text-gray-400">
                Subtotal ({cartProducts?.numOfCartItems} items)
              </span>{" "}
              <span>
                EGP {cartProducts?.data && cartProducts?.data?.totalCartPrice}
              </span>
            </p>
            <p className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-gray-400">Shipping</span>{" "}
              <span className="text-green-500 font-semibold">Free</span>
            </p>
            <p className="flex justify-between py-2.5">
              <span>Total</span>{" "}
              <span>EGP {cartProducts?.data?.totalCartPrice}</span>
            </p>
            <ProceedCheckOut cartId={cartProducts?.cartId} />
            <Link href={'/products'}>
              <Button className={"w-full my-1 bg-white text-black border hover:bg-black/10 cursor-pointer"}>
                Continue Shopping
              </Button>
            </Link>
          </div>
          <Button
            disabled={clearItems}
            variant="outline"
            onClick={() => clearCart()}
            className="my-2 text-destructive bg-white flex ms-auto items-center hover:text-destructive"
          >
            {clearItems ? <Spinner /> : <FaRegTrashAlt />}
            Clear Cart
          </Button>
        </div>
      </div>
    </>
  ) : (
    <div className="min-h-screen flex flex-col gap-4 justify-center items-center">
      <h1>Your Cart Is Empty</h1>
      <Link href={"/products"}>
        <Button className="bg-black text-white">Add One</Button>
      </Link>
    </div>
  );
}

export default Cart;
