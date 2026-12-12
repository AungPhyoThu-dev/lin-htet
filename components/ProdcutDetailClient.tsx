"use client";
import { Card,CardFooter } from "./ui/card";
import Image from "next/image";
import { useState } from "react";
import { Star,ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
type Product={
  id:string,
  name:string,
  images:string[],
  category:string,
  price:number,
  salePrice:number|null,
  description:string,
  rating:number,
}
type Props={
  product:Product;
}
export default function ProudctDetailClient({product}:Props){

  const [selectImage,setSelectImage]=useState(product.images[0]);
    const discountPrice=product.salePrice?Math.round(((product.price-product.salePrice)/product.price)*100):0;
  return(
      <div className="flex flex-row max-w-[1000px] mt-20 items-center justify-center mx-auto my-auto w-full gap-2">
   
       <Card className="w-[30%] h-[420px]">
     <div className="flex relative  h-[300px] shrink-0">
      <Image src={selectImage} alt={product.name} fill   className=" object-contain"/>
     </div>
   
        <div className="grid grid-cols-4 gap-3 mt-1">
          {product.images.slice(0,5).map((image,index)=>(
            <div key={index} onClick={()=>{
              setSelectImage(image)
            }}   className={`border rounded-lg p-1 cursor-pointer ${selectImage===image?"border-blue-400":" border-gray-400"}  justify-center px-auto`}>
<Image src={image} alt={product.name}  width={80}
          height={80}  className="w-14 h-14 object-contain"/>
            </div>
          ))}
        </div>
      </Card>
      <Card className="sm:w-[60%] p-6 h-[420px]">
        <div>
          <div className="inline-flex justify-center  items-center rounded-full bg-blue-100 text-gray-600 px-1 py-1 -mt-2 text-[10px] sm:text-[13px] font-semibold sm:w-[70px]  w-[60px]">
            <p>{product.category}</p>
          </div>
          <h1 className="font-bold text-2xl mt-3 ">{product.name}</h1>
          <div className="flex mt-3 gap-0.5 items-center">
{[1,2,3,4,5].map((star)=>(
  <Star key={star} size={18} className={`${star<=Math.round(product.rating)?"fill-orange-300 text-orange-400":"text-gray-500"}`}/>
))}
<span className="text-sm text-gray-500 ml-2">
  {product.rating.toFixed(1)} (Customer Rating)
</span>
          </div>
          <div className="mt-5">
            {product.salePrice != null ? (
              
    <div className="flex flex-row gap-2 items-center ml-2">
      
      <p className="font-bold text-orange-500 text-lg">
        ${product.salePrice.toFixed(2)}
      </p>

      <p className="text-sm font-semibold text-gray-600 line-through">
         ${product.price.toFixed(2)}
      </p>
      <p  className="bg-orange-100 text-orange-500 rounded-lg px-2 py-1 text-sm font-bold">-{discountPrice}%OFF</p>
    </div>
  ) : (
    <p className="font-semibold  text-blue-500 ml-2">
      ${product.price.toFixed(2)}
    </p>
  )}
          </div>
          <div className="mt-4 border-t border-gray-200 pt-5">
            <h1 className="text-lg font-semibold mb-3">Product Description</h1>
            <p className="text-gray-600 leading-7 text-sm">{product.description}</p>
          </div>
       
        </div>
        <CardFooter className="border-none ">
             <div  className="w-full flex flex-row justify-center gap-3 text-white ">
           <Button className="w-[200px] h-8 sm:h-13  text-xs sm:text-[15px] bg-blue-400 cursor-pointer">Add to Cart  <ShoppingCart size={18} className="w-3 h-3 sm:w-5 sm:h-5"/></Button>
              <Button  className="w-[200px] h-8 sm:h-13 text-xs sm:text-[15px]  bg-orange-400 cursor-pointer">Add to Wish  <ShoppingCart size={18} className="w-3 h-3 sm:w-5 sm:h-5"/></Button>
          </div>
        </CardFooter>
      </Card>
     
       
     
      
    </div>
  )
}