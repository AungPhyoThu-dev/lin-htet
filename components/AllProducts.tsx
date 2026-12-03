"use client";
import{Filter} from "lucide-react"
import { Card } from "./ui/card";
import { useState } from "react";
export default function AllProducts(){
  const [storeCategory,setStoreCategory]=useState("");
  const [storePrices,setStorePrices]=useState("All prices")
  return(
    <div className="flex   mt-5 w-[1500px] mx-auto gap-3">
      <Card className="sm:w-[250px]  h-[450px] ">
        <div className="flex gap-2 ml-2 items-center">
          <Filter size={19} className="text-orange-500"/>
          <p  className="text-lg font-bold">Filters</p>
        </div>
        <div className="ml-3">
          <p className="font-semibold text-[15px]" >Categories</p>
          <div className="flex  flex-col mt-4 gap-2 ">

            <label  className="flex gap-3 items-center" >
              <input type="checkbox" className="w-5 h-5"/>
Phones
            </label>
              <label  className="flex gap-3 items-center" >
              <input type="checkbox" className="w-5 h-5 "/>
              Laptops
            </label>
             <label  className="flex gap-3 items-center" >
              <input type="checkbox" className="w-5 h-5 "/>
              Audio
            </label>
             <label  className="flex gap-3 items-center" >
              <input type="checkbox" className="w-5 h-5 "/>
              Sneaker
            </label>
             <label  className="flex gap-3 items-center" >
              <input type="checkbox" className="w-5 h-5 "/>
              Game
            </label>
          </div>
        </div>
        <div className="ml-3 ">
          <p className="font-semibold text-[15px] mb-2" >Price Ranage</p>
          <label  className="flex items-center gap-2 cursor-pointer mb-2">
            <input type="radio" name="price" className="w-5 h-5"/>
            All prices
          </label>
            <label  className="flex items-center gap-2 cursor-pointer mb-2">
            <input type="radio" name="price" className="w-5 h-5"/>
            $0 - $50
          </label>
             <label  className="flex items-center gap-2 cursor-pointer mb-2">
            <input type="radio" name="price" className="w-5 h-5"/>
            $50 - $100
          </label>
             <label  className="flex items-center gap-2 cursor-pointer mb-2">
            <input type="radio" name="price" className="w-5 h-5"/>
            $100 - $150
          </label>
             <label  className="flex items-center gap-2 cursor-pointer mb-2">
            <input type="radio" name="price" className="w-5 h-5"/>
            $150 - $200
          </label>
             <label  className="flex items-center gap-2 cursor-pointer mb-2">
            <input type="radio" name="price" className="w-5 h-5"/>
          Over $200
          </label>
        </div>
      </Card>
      <Card className="w-full h-auto">All Products</Card>
    </div>
  )
}