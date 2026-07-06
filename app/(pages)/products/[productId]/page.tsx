import React from "react";
import { FaStar } from "react-icons/fa6";   
import AddToCart from "@/components/AddToCart/AddToCart";
import Slider from "@/components/Slider/Slider"; 
import HeartProduct from "@/components/HeartProduct/HeartProduct";
import { Daum } from "@/interfaces";

async function ProductDetails({ params }: { params: { productId: string } }) {
  const { productId } =await params;
  
  const response = await fetch(
    "http://localhost:3000/api/products/get-productDetails/" + productId
  );
  const  data: Daum  = await response.json();
  const product=data;
  return (
    <div>
      <h1 className="mb-5">Product <span className="text-blue-500">Details</span></h1>

      <div className="flex flex-col h-fit lg:flex-row gap-8 border-2 border-gray-200 rounded-2xl p-6">
        {/* Slider */}
        <div className="lg:w-1/3 w-full h-96">
          <Slider product={product} />
        </div>

        {/* Product Info */}
        <div className="lg:w-2/3 w-full flex flex-col justify-between">
          {/* Brand & Heart */}
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600 font-medium">{product?.brand?.name}</span>
            <HeartProduct id={product?.id} />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold mb-2">{product?.title}</h2>

          {/* Description */}
          <p className="text-gray-600 mb-2">{product?.description}</p>

          {/* Category */}
          <span className="text-gray-500 mb-4">{product?.category?.name}</span>

          {/* Quantity & Price */}
          <div className="flex justify-between items-center mb-4">
            <p className="flex items-center gap-2 text-gray-700 font-medium">
              Quantity: <span className="font-semibold">{product?.quantity}</span>
            </p>
            <p className="text-green-600 font-bold text-lg">${product?.price}</p>
          </div>

          {/* Rating */}
          <p className="flex items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400" />
            ))}
            <span className="text-gray-700 font-medium">{product?.ratingsAverage}</span>
          </p>

          {/* Add to Cart */}
          <div className="mt-auto">
            <AddToCart id={product?.id} />
          </div>
        </div>
      </div>
    </div>
 );
}

export default ProductDetails;