"use client"; 
import { responseCartPostitem } from "@/interfaces";
import { ListOfHearts } from "@/interfaces/wishingList";
import React, { createContext, useEffect, useState } from "react";

interface CartContextType {
  cartProducts: responseCartPostitem | null;
  setCartProducts: React.Dispatch<
    React.SetStateAction<responseCartPostitem | null>
  >;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  loadingWish: boolean;
  setLoadingWish: React.Dispatch<React.SetStateAction<boolean>>;
  getCart: () => Promise<void>;
  washingListContainer: ListOfHearts | null;
  setWashingListContainer: React.Dispatch<
    React.SetStateAction<ListOfHearts | null>
  >;
  getWashingList: () => Promise<void>;
}

export const CartContext = createContext<CartContextType | null>(null);

function CartContextProvider({ children }: { children: React.ReactNode }) {
  const [cartProducts, setCartProducts] = useState<responseCartPostitem | null>(
    null,
  );
  const [washingListContainer, setWashingListContainer] =
    useState<ListOfHearts | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingWish, setLoadingWish] = useState<boolean>(false);

  async function getCart(): Promise<void> {
    try {
      setLoading(true);

      const response = await fetch("http://localhost:3000/cart/api/get-cart");

      const data: responseCartPostitem = await response.json();

      setCartProducts(data || {});
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }
  async function getWashingList(): Promise<void> {
    try {
      setLoadingWish(true);
      const response = await fetch("http://localhost:3000/wishlist/api/get-wishlist");

      const data: ListOfHearts = await response.json();

      setWashingListContainer(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingWish(false);
    }
  }

  useEffect(() => {
    getCart();
    getWashingList();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartProducts,
        setCartProducts,
        loading,
        setLoading,
        getCart,
        getWashingList,
        washingListContainer,
        setWashingListContainer,
        setLoadingWish,
        loadingWish,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContextProvider;
