"use client";
import { useState } from "react";
import{Dialog,DialogTrigger,DialogContent,DialogFooter} from "./ui/dialog";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ShoppingCart } from "lucide-react";
type Product={
  id:string,
  name:string,
  images:string[],
  category:string,
  price:number,
  salePrice:null|number,
  
}
type Props={
product:Product
}
export default function AddToCartDialog({product}:Props){
  const [open,setOpen]=useState(false);
  return(
    <>
     <Button onClick={(e)=>{
       e.preventDefault();
    e.stopPropagation();
      setOpen(true)
     }} className="w-[90%] h-8 sm:h-10 text-xs sm:text-sm">Add to Cart  <ShoppingCart size={15} className="w-3 h-3 sm:w-4 sm:h-4"/></Button>
      <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent className="bg-white w-[calc(100%-2rem)] sm:max-w-[600px] p-6 ">
<div className="flex">
  <Card className="w-[40%] flex items-center justify-center">
<Image src={product.images[0]} alt={product.name} width={150} height={150} className="w-full h-36 object-contain"/>
  </Card>
  <Card className="flex-1 p-3">
<div>
<h1>{product.name}</h1>
</div>
  </Card>
</div>
    </DialogContent>

    
    </Dialog>
    </>
  
  )
}