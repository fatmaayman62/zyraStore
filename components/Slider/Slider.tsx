
"use client"
import React from "react";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay"; 
import { Daum } from "@/interfaces";

function Slider({ product }:{product:Daum}) {
  return (
    <>
      <Carousel
        opts={{
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
      >
        <CarouselContent>
          {product?.images.map((item, index) => (
            <CarouselItem key={index}>
              <Image
                width={200}
                height={200}
                className="w-full h-90 object-cover"
                src={item}
                alt={product.title}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </>
  );
}

export default Slider;
