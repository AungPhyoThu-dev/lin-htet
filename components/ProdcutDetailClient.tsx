"use client";
import { Card,CardFooter } from "./ui/card";
import Image from "next/image";
import { useState } from "react";
import { Star,ShoppingCart,CheckCircle2 } from "lucide-react";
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
  stock:number
}
type Props={
  product:Product;
}
export default function ProudctDetailClient({product}:Props){

  const [selectImage,setSelectImage]=useState(product.images[0]);
  const [qualtity,setQualtity]=useState(1);
    const discountPrice=product.salePrice?Math.round(((product.price-product.salePrice)/product.price)*100):0;
  return(
      <div className="flex sm:flex-row flex-col max-w-[1000px] sm:mt-20 mt-10 items-center justify-center mx-auto my-auto w-full gap-2">
   
       <Card className="sm:w-[30%] w-full sm:p-0 p-2  h-[450px]">
     <div className="flex relative  h-[330px] shrink-0">
      <Image src={selectImage} alt={product.name} fill   className=" object-contain"/>
     </div>
   
        <div className="grid grid-cols-4 gap-3 mt-5">
          {product.images.slice(0,5).map((image,index)=>(
            <div key={index} onClick={()=>{
              setSelectImage(image)
            }}   className={`border  rounded-lg p-1 cursor-pointer ${selectImage===image?"border-blue-400":" border-gray-400"}  justify-center px-auto`}>
<Image src={image} alt={product.name}  width={80}
          height={80}  className="w-14  h-14 object-contain"/>
            </div>
          ))}
        </div>
      </Card>
      <Card className="sm:w-[60%] w-full p-6 h-[450px]">
        <div>
          <div className="inline-flex justify-center  items-center rounded-full bg-blue-100 text-gray-600 sm:px-1  py-1 -mt-2 text-[10px] sm:text-[13px] font-semibold sm:w-[70px]  w-[60px]">
            <p>{product.category}</p>
          </div>
          <h1 className="font-bold sm:text-2xl text-[18px] mt-3 ">{product.name}</h1>
          <div className="flex mt-3 gap-0.5 items-center">
{[1,2,3,4,5].map((star)=>(
  <Star key={star} size={18} className={`${star<=Math.round(product.rating)?"fill-orange-300 text-orange-400":"text-gray-500"}`}/>
))}
<span className="text-sm text-gray-500 sm:ml-2 ">
  {product.rating.toFixed(1)} (Customer Rating)
</span>
          </div>
           <span className="text-sm mt-1 items-center gap-1 text-green-500 flex flex-row">
            <CheckCircle2 size={15} />
    {product.stock} <span>{product.stock>1?"products":"prodcut"} available</span>
  </span>
          <div className="mt-3">
            {product.salePrice != null ? (
              
    <div className="flex flex-row gap-2 items-center sm:ml-2">
      
      <p className="font-bold text-orange-500 sm:text-lg text-md">
        ${product.salePrice.toFixed(2)}
      </p>

      <p className="sm:text-sm text-[13px] font-semibold text-gray-600 line-through">
         ${product.price.toFixed(2)}
      </p>
      <p  className="bg-orange-100 text-orange-500 rounded-lg px-2 py-1 sm:text-sm text-[12px]  font-bold">-{discountPrice}%OFF</p>
    </div>
  ) : (
    <p className="font-semibold  text-blue-500 ml-2">
      ${product.price.toFixed(2)}
    </p>
  )}
          </div>
          <div className="mt-4 border-t border-gray-200 pt-5">
            <h1 className="sm:text-lg text-[16px] font-semibold mb-3">Product Description</h1>
            <p className="text-gray-600 leading-7 sm:text-sm text-[12px]">{product.description}</p>
          </div>
     <div className="flex flex-row justify-between items-center mt-4">
  <h1 className="sm:text-lg text-[16px] font-semibold text-gray-700">
    Quantity
  </h1>

  <div className="flex flex-row items-center gap-3">
    <Button
      variant="outline"
      size="icon"
      className="sm:h-9 sm:w-9 w-7 h-7 shadow-sm rounded-md border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
      disabled={qualtity <= 1}
      onClick={() => setQualtity(q => Math.max(1, q - 1))}
    >
      -
    </Button>

    <span className="w-6 text-center text-sm font-semibold text-gray-800">
      {qualtity}
    </span>

    <Button
      variant="outline"
      size="icon"
      className="sm:h-9 sm:w-9 w-7 h-7 rounded-md border-gray-200 bg-gray-50 shadow-sm text-gray-700 hover:bg-gray-100"
      disabled={qualtity >= product.stock}
      onClick={() => setQualtity(q => Math.min(product.stock, q + 1))}
    >
      +
    </Button>
  </div>
</div>
        </div>
        <CardFooter className="border-none ">
             <div  className="w-full flex flex-row justify-center gap-3 text-white ">
           <Button className="sm:w-[200px] w-[130px] h-10 sm:h-13  text-xs sm:text-[15px] bg-blue-400 cursor-pointer">Add to Cart  <ShoppingCart size={18} className="hidden sm:block w-3 h-3 sm:w-5 sm:h-5"/></Button>
              <Button  className="sm:w-[200px] w-[130px] h-10 sm:h-13 text-xs sm:text-[15px]  bg-orange-400 cursor-pointer">Add to Wish  <ShoppingCart size={18} className="hidden sm:block w-3 h-3 sm:w-5 sm:h-5"/></Button>
          </div>
        </CardFooter>
      </Card>
     
       
     
      
    </div>
  )
}