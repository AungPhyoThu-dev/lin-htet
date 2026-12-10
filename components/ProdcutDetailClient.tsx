"use client";
import { Card } from "./ui/card";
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
  return(
      <div className="flex flex-row max-w-[1400px] h-[100vh] items-center justify-center mx-auto my-auto w-full">
   
       <Card className="sm:w-[230px]">
        <p>Image</p>
        
      </Card>
      <Card className="w-full"><p></p>Product Detail</Card>
     
       
     
      
    </div>
  )
}