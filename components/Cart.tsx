import CartClient from "./CartClient";
import { connection } from "next/server";
import isAuth from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Annoyed,ShoppingCart,ArrowRight} from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "./ui/button";
export default async function Cart(){
        await connection();
    const user=await isAuth();
    if(!user){
          redirect("/auth/login");
    }
    const existCart=await prisma.cart.findUnique({
        where:{userId:user.id},
        include:{
            items:{
        include:{
            product:true
        }
            }
        }

    });
    if(!existCart||existCart.items.length===0){
     return(
        <div className="flex justify-center h-[700px] flex-col items-center text-center">
            <div className="border p-10 mb-4 rounded-full bg-black">
                 <ShoppingCart size={30}     strokeWidth={1.5}  className="text-white"/>
            </div>
           
            <div className="flex flex-row gap-1 items-center">
                <h1 className="text-[20px] font-semibold">You Cart is Empty</h1>
                <Annoyed size={20} className="mt-1"/>
            </div>
            
            <p className="text-[12px] text-gray-500 mt-2">  Looks like you haven't added any products to your cart yet.
        Let's find something you'll love!</p>
        <Link href="/shop/products">
<Button className="cursor-pointer p-6 mt-4 border text-white bg-orange-400 border-gray-300">Explore Products<ArrowRight/></Button>
</Link>

        </div>
     )
    }

async function AddQuantity(cartItemId:string) {
"use server";
const existCartItem=await prisma.cartItem.findFirst({
    where:{id:cartItemId},
    include:{
        product:true
    }
})
if(!existCartItem){
return{
    success:false,
    message:"CartItem is not exist"
}
}
if(existCartItem.quantity>=existCartItem.product.stock){
    return{
        success:false,
        message:"Sorry, not enough stock available"
    }
}
await prisma.cartItem.update({
    where:{id:cartItemId},
    data:{
        quantity:{
            increment:1
        }
    }
});
return{
    success:true,
    message:"Quantity increase successful"
}
}
async function DecreaseQuantity(cartItemId:string) {
    "use server";
    const existCartItem=await prisma.cartItem.findFirst({
        where:{id:cartItemId},
        include:{
            product:true
        }
    })
    if(!existCartItem){
return{
    success:false,
    message:"CartItem is not exist"
}
}
    if(existCartItem.quantity<=1){
        return{
            success:false,
            message:"Minimum quantity is 1"
        }
    }
    await prisma.cartItem.update({
        where:{id:cartItemId},
        data:{
            quantity:{
                decrement:1
            }
        }
    })
    return {
        success:true,
        message:"Quantity decrease successful"
    }
}
async function RemoveCartItem(cartItemId:string) {
    "use server";
    const existCartItem=await prisma.cartItem.findFirst({
        where:{id:cartItemId},
       
    })
    if(!existCartItem){
        return{
            success:false,
            message:"CartItem is not exist"
        }
    }
    await prisma.cartItem.deleteMany({
        where:{id:existCartItem.id}
    })
    return{
        success:true,
        message:"Remove CartItem Successful"
    }
}
    return(
       <>
       
       <CartClient cartItems={existCart.items} AddQuantity={AddQuantity} DecreaseQuantity={DecreaseQuantity} RemoveCartItem={RemoveCartItem}/>
       </>
    )
}
