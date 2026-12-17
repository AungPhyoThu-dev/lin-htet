"use client";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
type Product={
  id:string,
  name:string,
  price:number,
  salePrice:number| null,
  rating:number,
    description: string;
  category:string,
images:string[],
}
type Props={
  relatedProducts:Product[]
}
export default  function RelatedProducts({relatedProducts}:Props) {
  return(
    <div className="mt-5 flex">
  
     
       <div className="flex items-start mt-6 sm:mt-15 w-full max-w-[1400px] mx-auto gap-1 sm:gap-3 flex-col">
        <div className="flex flex-col sm:mb-2 mb-1">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight border-l-4 border-orange-500 sm:pl-3 pl-1">
    Related Products
  </h1>
  <p className="text-sm text-gray-500 ml-2">
    You might also like these products
  </p>
        </div>

    <div className="w-full min-w-0 grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-5">
      {relatedProducts.map((product)=>{
        return(
          <Link key={product.id} href={`/shop/products/${product.id}`} className="group block ">
             <div  >
              <Card  className="w-full sm:min-h-auto   cursor-pointer flex flex-col mx-auto  transition-shadow hover:shadow-md">
<div>
   <div className="flex items-center gap-1 text-sm mb-1 mr-3 justify-end ">
    <Star
      size={15}
      className="fill-yellow-400 text-yellow-400"
    />
    <span className="font-semibold text-gray-700">
      {product.rating.toFixed(1)}
    </span>
  </div>
<Image src={product.images[0]} alt={product.name}   width={200}
  height={150}   className="w-full sm:h-40 h-32 object-contain group-hover:scale-110 transition-transform duration-500"/>
</div>
<div className="inline-flex justify-center ml-1 items-center rounded-full bg-blue-100 text-gray-600 px-1 py-1 -mt-2 text-[10px] sm:text-[10px] font-semibold  w-[60px]">
  {product.category}
</div>
<div className="font-semibold sm:text-sm text-[11px] ml-1 -mt-2"><p>{product.name}</p></div>
 <div className="text-xs font-semibold ml-1 sm:text-xs text-gray-600 truncate -mt-1 ">
          {product.description}
          </div>
<div className="-mt-2">
   {product.salePrice != null ? (
    <div className="flex flex-row gap-2 items-center ml-2">
      <p className="font-bold text-orange-500">
        ${product.salePrice.toFixed(2)}
      </p>

      <p className="text-xs text-gray-500 line-through">
         ${product.price.toFixed(2)}
      </p>
    </div>
  ) : (
    <p className="font-semibold  text-blue-500 ml-2">
      ${product.price.toFixed(2)}
    </p>
  )}

</div>



            </Card>
          </div></Link>
       
       
        )
      })}
    </div>
  </div>
    </div>
 
  )
}