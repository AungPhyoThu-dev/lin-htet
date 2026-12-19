"use client";
import { useState } from "react";
import{Dialog,DialogTrigger,DialogContent,DialogFooter} from "./ui/dialog";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import AddToCart from "./AddToCart";
import{toast} from "sonner";
import { useRouter } from "next/navigation";
import { ShoppingCart,CheckCircle } from "lucide-react";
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
  const router=useRouter();
  const [open,setOpen]=useState(false);
   const handleClick=async(prodcutId:string)=>{
  try {
      const result=await AddToCart(prodcutId);
  if(!result.success){
   
toast.error(result.message);
    return;
    

  }
     toast.success(result.message);
       setOpen(true);
  } catch (error) {
     toast.error("Something went wrong. Please try again.");
  }

 }

  return(
    <>
     <Button onClick={(e)=>{
       e.preventDefault();
    e.stopPropagation();
    handleClick(product.id)
    

     }} className="w-[90%] h-8 sm:h-10 text-xs sm:text-sm">Add to Cart  <ShoppingCart size={15} className="w-3 h-3 sm:w-4 sm:h-4"/></Button>
      <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent className="bg-white w-[calc(100%-2rem)] sm:max-w-[500px] p-4">
        <div className="flex items-center gap-3 ">
            <CheckCircle className="text-green-500" />
            <p className="font-semibold">This product has been selected!</p>
          </div>
<div className="flex  sm:gap-2 gap-1 ">
   
  <Card className="sm:w-[40%] w-[45%] min-w-0  flex items-center justify-center">
<Image src={product.images[0]} alt={product.name} width={150} height={150} className="w-full h-36 object-contain"/>
  </Card>
  <div className="flex-1 min-w-0  sm:p-3 border-none flex-col flex">
<div>
  <p className="inline-flex justify-center  items-center rounded-full bg-blue-100 text-gray-600 px-1 py-1 mb-1 text-[10px] sm:text-[10px] font-semibold  w-[60px]">{product.category}</p>
<h1 className="text-1xl font-semibold ml-2 sm:ml-0">{product.name}</h1>
<div className="mt-2 ml-2 sm:ml-0">
   {product.salePrice != null ? (
    <div className="flex flex-row gap-2 items-center ">
      <p className="font-bold text-orange-500">
        ${product.salePrice.toFixed(2)}
      </p>

      <p className="text-xs text-gray-500 line-through">
         ${product.price.toFixed(2)}
      </p>
    </div>
  ) : (
    <p className="font-semibold  text-blue-500 ">
      ${product.price.toFixed(2)}
    </p>
  )}

</div>
<div className="sm:gap-2  flex mt-5">
  <Button variant="outline" onClick={()=>{
    setOpen(false)
  }}   className="flex-1 sm:h-10 h-8 text-xs sm:text-sm bg-blue-400 border-gray-300 text-white cursor-pointer">Shopping</Button>
  <Button className="flex-1 sm:h-10 h-8 text-xs sm:text-sm bg-orange-400 border-gray-300 text-white cursor-pointer"onClick={()=>{
    router.push('/shop/cart')
    setOpen(false);
  }}>View Cart</Button>
</div>
</div>
  </div>

</div>
 
    </DialogContent>

    
    </Dialog>
    </>
  
  )
}