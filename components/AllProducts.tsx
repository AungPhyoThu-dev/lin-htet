"use client";
import{Filter,Star,ShoppingCart,SlidersHorizontal,ArrowDownWideNarrow } from "lucide-react"
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { Input } from "./ui/input";
import { DropdownMenu,DropdownMenuItem,DropdownMenuTrigger,DropdownMenuContent } from "./ui/dropdown-menu";
import { useState } from "react";
import Image from "next/image";

type product={
  id:string,
  name:string,
  images:string[],
  category:string,
  rating:number,
  price:number,
  salePrice:number|null,
  description:string
}
type Props={
  products:product[]
}
export default function AllProducts({products}:Props){
  const [storeCategory,setStoreCategory]=useState<string[]>([]);
  const [storePrices,setStorePrices]=useState("All prices")
  const[sortBy,setSortBy]=useState("Sort")
  const categories=[
    "Phones",
    "Laptops",
    "Audio",
    "Sneaker",
    "Game",
  ]
  const sort=[
    "Sort",
    "Most Popular",
    "Least Popular",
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
const sortFilter=[...filteredProducts].sort((a,b)=>{
 if(sortBy==="Most Popular"){
  return b.rating-a.rating;
 }
 if(sortBy==="Least Popular"){
  return a.rating-b.rating;
 }
 return 0;
})
  return(
    <>
    <div className="w-full sm:w-[500px] mx-auto flex mt-5">
       <Field orientation="horizontal" className="sm:gap-2 gap-1 mx-2">
      <Input type="search" placeholder="Search"   className="sm:h-11 h-9 rounded-xl bg-white focus-visible:ring-0 border-gray-200 shadow-sm hover-none"/>
      <Button  className="bg-blue-400 sm:p-5 p-4 text-white shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1">Search</Button>
    </Field>
    </div>
   <div className="flex flex-row justify-between mt-4 mx-2">
    <div>
      <Button className="bg-white border-gray-200 text-sm font-semibold"><SlidersHorizontal className="w-3 h-3 text-orange-400"/>Filters</Button>
    </div>
    <div >
      <DropdownMenu >
        <DropdownMenuTrigger  className="flex items-center justify-center gap-1 px-3 py-1 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all">
          {sortBy} <ArrowDownWideNarrow size={16} className=" text-blue-400"/>
        </DropdownMenuTrigger>
        <DropdownMenuContent     className="bg-white min-w-[130px]  rounded-xl shadow-lg  p-1" align="start">
          {sort.map((item)=>(
            <DropdownMenuItem key={item} onClick={()=>{
              setSortBy(item)
            }}>{item}</DropdownMenuItem>
          ))}

        </DropdownMenuContent>
      </DropdownMenu>
    </div>
   </div>
     <div className="flex   mt-5 w-full max-w-[1400px] mx-auto gap-1 sm:gap-3">
    
      <Card className="sm:w-[250px]  h-[450px] sticky top-20 self-start  hidden sm:flex">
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
      <div className="w-full min-w-0 grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-5">
          {sortFilter.map((product)=>{
             
            return(
               <Card key={product.id} className="w-full sm:min-h-[380px]  cursor-pointer flex flex-col mx-auto">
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
<div className="w-[130px] sm:w-[180px] mx-auto p-1 border rounded-lg bg-orange-400 text-white text-center">
  <Button className="w-[90%] h-8 sm:h-10 text-xs sm:text-sm">Add to Cart  <ShoppingCart size={15} className="w-3 h-3 sm:w-4 sm:h-4"/></Button>
</div>


            </Card>
            )
           
})}
      </div>
    
    </div></>
   
  )
}