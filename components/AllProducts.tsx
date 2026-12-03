"use client";
import{Filter,Star,ShoppingCart} from "lucide-react"
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useState } from "react";
import Image from "next/image";

type product={
  id:string,
  name:string,
  images:string[],
  category:string,
  rating:number,
  price:number,
  salePrice:number|null
}
type Props={
  products:product[]
}
export default function AllProducts({products}:Props){
  const [storeCategory,setStoreCategory]=useState<string[]>([]);
  const [storePrices,setStorePrices]=useState("All prices")
  const categories=[
    "Phones",
    "Laptops",
    "Audio",
    "Sneaker",
    "Game",
  ]
  const prices=[
      "All prices",
    "$0 - $50",
    "$50 - $100",
    "$100 - $150",
    "$150 - $200",
    "Over $200",
  ]

const handleCategory=(category:string)=>{
  setStoreCategory((prev)=>prev.includes(category)?prev.filter((item)=>item!==category):[...prev,category])
}
const filteredProducts=products.filter((product)=>{
  const productPrice=product.salePrice?? product.price;
  const matchCategory=storeCategory.length===0||storeCategory.includes(product.category);
  const matchPrice=storePrices==="All prices"||  (storePrices === "$0 - $50" && productPrice >= 0 && productPrice <= 50) ||
  (storePrices === "$50 - $100" && productPrice > 50 && productPrice <= 100) ||
  (storePrices === "$100 - $150" && productPrice > 100 && productPrice <= 150) ||
  (storePrices === "$150 - $200" && productPrice > 150 && productPrice <= 200) ||
  (storePrices === "Over $200" && productPrice > 200);
  return matchCategory && matchPrice
})
  return(
    <div className="flex   mt-5 w-[1400px] mx-auto gap-3">
      <Card className="sm:w-[250px]  h-[450px] sticky top-20 self-start  ">
        <div className="flex gap-2 ml-2 items-center">
          <Filter size={19} className="text-orange-500"/>
          <p  className="text-lg font-bold">Filters</p>
        </div>
        <div className="ml-3">
          <p className="font-semibold text-[15px]" >Categories</p>
          <div className="flex  flex-col mt-4 gap-2 ">
{categories.map((category)=>(
      <label key={category}  className="flex gap-3 items-center cursor-pointer" >
              <input   type="checkbox" checked={storeCategory.includes(category)}  onChange={()=>handleCategory(category)} className="w-5 h-5 cursor-pointer"/>
{category}
            </label>
))}
      
         
          </div>
        </div>
        <div className="ml-3 ">
          <p className="font-semibold text-[15px] mb-2" >Price Ranage</p>
     
         {prices.map((price)=>(
     <label key={price}  className="flex items-center gap-2 cursor-pointer mb-2">
            <input type="radio" name="price"  checked={storePrices === price} onChange={()=>setStorePrices(price)} className="w-5 h-5"/>
         {price}
          </label>
         ))}
        </div>
      </Card>
      <div className="w-full grid grid-cols-2 sm:grid-cols-5 gap-5">
          {filteredProducts.map((product)=>{
             
            return(
               <Card key={product.id} className="w-full h-[360px] cursor-pointer">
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
  height={150}   className="w-full h-40 object-contain group-hover:scale-110 transition-transform duration-500"/>
</div>
<div className="inline-flex justify-center ml-1 items-center rounded-full bg-orange-100 text-gray-600 px-1 py-1 -mt-2 text-[11px] sm:text-xs font-semibold  w-[60px]">
  {product.category}
</div>
<div className="font-semibold text-sm   group-hover:text-orange-500 transition-colors -mt-2 ml-1"><p>{product.name}</p></div>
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
    <p className="font-semibold text-black ml-2">
      ${product.price.toFixed(2)}
    </p>
  )}

</div>
<div className="w-[130px] sm:w-[180px] mx-auto p-1 border rounded-lg bg-orange-400 text-white text-center">
  <Button className="w-[90%] ">Add to Cart  <ShoppingCart/></Button>
</div>


            </Card>
            )
           
})}
      </div>
    
    </div>
  )
}