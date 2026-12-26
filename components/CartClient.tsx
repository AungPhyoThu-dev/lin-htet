"use client";

import { Card } from "./ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Trash2} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import{toast} from "sonner";
type Product={
    id:string,
    name:string,
    images:string[],
    category:string,
    salePrice:number|null,
    price:number,
    stock:number
}
type CartItem={
id:string,
quantity:number,

product:Product
}
type Props={
    cartItems:CartItem[],
    AddQuantity:(cartItemId:string)=>Promise<{
        success:boolean,
        message:string
    }>,
    DecreaseQuantity:(cartItemId:string)=>Promise<{
        success:boolean,
        message:string
    }>,
    RemoveCartItem:(cartItemId:string)=>Promise<{
        success:boolean,
        message:string
    }>
}
export default  function CartClient({cartItems,AddQuantity,DecreaseQuantity,RemoveCartItem}:Props){
    const router=useRouter();
    const SubTotal=cartItems.reduce(total,item)=>{
        const price=
    }
    return(
        <div className="sm:w-[1300px] w-full mx-auto sm:my-10 my-6">
        <div className="mb-4">
            <h1 className="text-2xl ml-1 sm:ml-0 font-bold text-gray-800">Shopping Cart</h1>
            <span className="sm:text-sm text-[12px] text-gray-600 ml-2">  Review your selected products before checkout.</span>
        </div>
         <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr] gap-6 items-start">
            <div>
                <Card >
    {
cartItems.map((item)=>{
return(
    <div className="select-none" key={item.id} >
         <Card  className="flex  flex-row mb-1 sm:mx-5 mx-2 shadow-md">
        <div className=" p-2 ml-4">
            <Image src={item.product.images[0]} alt={item.product.name} width={50} height={50} className="sm:w-20 sm:h-20  w-25 h-36   object-contain"  />
        </div>

<div className="flex flex-col ml-1 sm:mt-2 flex-1 min-w-0">
        <div className="inline-flex justify-center  items-center rounded-full bg-blue-100 text-gray-600 px-1 py-1 mb-2 text-[10px] sm:text-[12px] font-semibold  w-[70px]">
  {item.product.category}
</div>

   
    <div className="sm:flex  justify-between items-center w-full">
        <div className="sm:mb-0 mb-2 flex sm:flex-col">
             <h1 className="sm:text-[15px] text-[14px] font-semibold flex-1 min-w-0 sm:mb-2 mb-2 ">{item.product.name}</h1>
                      <div className="sm:mb-3">
   {item.product.salePrice != null ? (
    <div className="flex flex-row gap-2 items-center sm:ml-2">
      <p className="font-bold text-orange-500">
        ${item.product.salePrice.toFixed(2)}
      </p>

      <p className="text-xs text-gray-500 line-through">
         ${item.product.price.toFixed(2)}
      </p>
    </div>
  ) : (
    <p className="font-semibold  text-blue-500 ml-2">
      ${item.product.price.toFixed(2)}
    </p>
  )}

</div>
        </div>
        

         <div className="flex sm:flex-row flex-col sm:items-center sm:gap-4 sm:mb-5">
             <div className="flex flex-row items-center sm:gap-2  ">
                <h1 className="mr-3 text-sm font-semibold text-gray-600">Quantity</h1>
                <Button onClick={async(e)=>{
                    e.stopPropagation();
                    const result=await DecreaseQuantity(item.id);
                    if(!result.success){
                        console.log(result.success)
                    }
                    if (result.success) {
            router.refresh();
        } else {
            console.log(result.message);
        }
                }} variant="outline"
      size="icon"
      className="sm:h-7 sm:w-7 w-7 h-7 shadow-sm rounded-md border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 cursor-pointer">
-
                </Button>
                 <span className="w-6 text-center text-sm font-semibold text-gray-800 flex justify-center tabular-nums">
      {item.quantity}
    </span>
    <Button onClick={async(e)=>{
e.stopPropagation();
const result=await AddQuantity(item.id);
if(!result.success){
    console.log(result.message)
};
if(result.success){
    router.refresh();
}

    }} variant="outline"
      size="icon"
      className="sm:h-7 sm:w-7 w-7 h-7 rounded-md border-gray-200 bg-gray-50 shadow-sm text-gray-700 hover:bg-gray-100">
+
    </Button>
         </div>
         <Button onClick={async(e)=>{
            e.stopPropagation();
            const result=await RemoveCartItem(item.id);
            if(!result.success){
                toast.error(result.message)
                console.log(result.message)
            };
            if(result.success){
                toast.success(result.message)
                router.refresh()
            }
          }} className="mr-4 text-red-500 cursor-pointer border  bg-red-600 text-white sm:mt-0 mt-3 shadow-md  w-18 h-8">
            <p>Remove</p>
          <Trash2   className="w-5 h-5 hidden sm:flex-1"/>
         </Button>
         </div>
        

</div>



</div>

    </Card>
   
    </div>
   
    
)
})
                }
                </Card>
            

            </div>

<Card className="border shadow-md">
<div>
<div className="flex  justify-between items-center">
    
    <div>
        <h1 className="text-[20px] mb-1 ml-2 font-semibold  ">Order Summary</h1>
        <p className="text-[12px] text-gray-600 ml-2 ">Review your purchase before checkout.</p>
    </div>
    <p className="mr-2 px-4 py-2 border-none text-white bg-green-500 rounded-lg">{cartItems.length} {cartItems.length>1?"items":"item"}</p>
</div>
<Separator className="my-4 w-[90%] mx-auto h-[1px] bg-gray-300" />
<div>
    <div>
            <p>Subtotal</p>

    </div>

</div>
</div>
</Card>
     </div></div>
    
    )
}