"use client";

import { Card } from "./ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Trash2} from "lucide-react";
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
    }>
}
export default  function CartClient({cartItems,AddQuantity}:Props){
    const router=useRouter();
    return(
        <div className="sm:w-[1400px] w-full mx-auto sm:my-10 my-6">
        <div className="mb-4">
            <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
            <span className="text-sm text-gray-600">  Review your selected products before checkout.</span>
        </div>
         <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr] gap-6 items-start">
            <div>
                <Card >
    {
cartItems.map((item)=>{
return(
    <div className="select-none" key={item.id} >
         <Card  className="flex flex-row mb-1 mx-5 shadow-md">
        <div className="border border-gray-400 p-2 ml-4">
            <Image src={item.product.images[0]} alt={item.product.name} width={50} height={50} className="w-20 h-20     object-contain"  />
        </div>

<div className="flex flex-col ml-1 mt-2 flex-1 min-w-0">
        <div className="inline-flex justify-center  items-center rounded-full bg-blue-100 text-gray-600 px-1 py-1 mb-2 text-[10px] sm:text-[12px] font-semibold  w-[70px]">
  {item.product.category}
</div>

   
    <div className="flex justify-between items-center w-full">
         <h1 className="text-[15px] font-semibold">{item.product.name}</h1>
         <div className="flex flex-row items-center ">
                <h1 className="mr-3 text-sm font-semibold text-gray-600">Quantity</h1>
                <Button  variant="outline"
      size="icon"
      className="sm:h-7 sm:w-7 w-7 h-7 shadow-sm rounded-md border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 cursor-pointer">
-
                </Button>
                 <span className="w-6 text-center text-sm font-semibold text-gray-800">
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
         <Button className="mr-4 text-red-500 cursor-pointer">
          <Trash2  className="w-5 h-5"/>
         </Button>

</div>

<div>
   {item.product.salePrice != null ? (
    <div className="flex flex-row gap-2 items-center ml-2">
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

    </Card>
   
    </div>
   
    
)
})
                }
                </Card>
            

            </div>

<Card>
Hi
</Card>
     </div></div>
    
    )
}