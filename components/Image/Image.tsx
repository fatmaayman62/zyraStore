import { Category_Brand } from "@/interfaces/category_brand";
import Image from "next/image";
import Link from "next/link";   

function ImageUI({ item,itemName }: { item: Category_Brand,itemName:string }) { 
  return (
    <Link href={`specific_products/${itemName}/${item?._id}`}> 
        <Image
          src={item?.image}
          width={300}
          height={300}
          className={"h-full w-full rounded-2xl cursor-pointer"}
          alt={item?.name}
        /> 
    </Link>
  );
}

export default ImageUI;
