import Image from 'next/image'
import React from 'react'
import HeartProduct from '../HeartProduct/HeartProduct'
import Link from 'next/link' 
import { FaStar } from 'react-icons/fa'
import AddToCart from '../AddToCart/AddToCart'
import { Daum } from '@/interfaces'

function ProductItem({item,id}:{item:Daum,id:string}) {
  return (
    <div 
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4 relative flex flex-col"
          >
            {/* Heart Icon */}
            <div className="absolute top-3 right-3 z-10">
              <HeartProduct id={id} />
            </div>

            {/* Product Image */}
            <Link href={`/products/${id}`}>
              <figure className="h-52 w-full overflow-hidden rounded-xl">
                <Image
                  width={300}
                  height={300}
                  src={item?.imageCover}
                  alt={item?.title}
                  className="h-full w-full object-cover hover:scale-110 transition duration-300"
                />
              </figure>
            </Link>

            {/* Product Info */}
            <div className="mt-4 flex flex-col flex-1">
              <h2 className="font-semibold text-lg mb-1">
                {item?.title?.split(" ", 3).join(" ")}
              </h2>
              <p className="text-gray-400 text-sm mb-2">{item?.category?.name}</p>

              <div className="flex items-center justify-between mb-3">
                <span className="text-green-600 font-bold text-lg">
                  ${item?.price}
                </span>
                <div className="flex items-center gap-1 text-yellow-400 text-sm">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                  <span className="text-gray-600 ml-1 text-xs">
                    {item?.ratingsAverage}
                  </span>
                </div>
              </div>

              <AddToCart id={id} />
            </div>
          </div>
  )
}

export default ProductItem