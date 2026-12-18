"use client";
import { Card } from "./ui/card";
export default  function CartClient(){
    return(
        <div className="sm:w-[1400px] w-full mx-auto sm:my-10 my-6">
        <div className="mb-4">
            <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
            <span className="text-sm text-gray-600">  Review your selected products before checkout.</span>
        </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 flex flex-col">
<Card>
<p>Hello</p>
</Card>
<Card>
Hi
</Card>
     </div></div>
    
    )
}