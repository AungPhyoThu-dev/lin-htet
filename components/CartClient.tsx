"use client";

import { Card } from "./ui/card";
import Image from "next/image";
import { Separator } from "./ui/separator"

type Product={
    id:string,
    name:string,
    images:string[],
    category:string,
    salePrice:number|null,
    price:number,
    
}
type CartItem={
id:string,
quantity:number,
product:Product
}
type Props={
    cartItems:CartItem[]
}
export default  function CartClient({cartItems}:Props){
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
    <div key={item.id} className="border-b last:border-b-0 ">
         <div  className="flex flex-row mb-3">
        <div className="border border-gray-400 p-2 ml-4">
            <Image src={item.product.images[0]} alt={item.product.name} width={50} height={50} className="w-20 h-20     object-contain"  />
        </div>

<div className="flex flex-col ml-8 mt-2">
        <div className="inline-flex justify-center  items-center rounded-full bg-blue-100 text-gray-600 px-1 py-1 mb-2 text-[10px] sm:text-[12px] font-semibold  w-[70px]">
  {item.product.category}
</div>
    <h1 className="text-[15px] font-semibold">{item.product.name}</h1>

<div className="mt-3">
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
<div>
    <h1>Quantity</h1>
</div>
</div>

    </div>
   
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