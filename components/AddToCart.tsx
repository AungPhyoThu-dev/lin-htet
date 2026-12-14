"use server"
import isAuth from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { error } from "console";

export default async function AddToCart(prodcutId:string){
  const user=await isAuth()
  if(!user){
    return{
      success:false,
      message:"Please Login first",
      isGuest:true,
      
    }
    
  }
  const product = await prisma.product.findUnique({
  where: { id: prodcutId }
});

if (!product || !product.isActive || product.stock < 1) {
  return {
    success: false,
    message: "Product is unavailable"
  };
}
 let existCart=await prisma.cart.findUnique({
  where:{userId:user.id}
 })

 if(!existCart){
  existCart=await prisma.cart.create({
    data:{
      userId:user.id,

    }

  })
 }
const existItem=await prisma.cartItem.findFirst({
  where:{cartId:existCart.id,productId:prodcutId}
})
if(existItem){
  await prisma.cartItem.update({
    where:{
      id:existItem.id
    },
    data:{
      quantity:{
        increment:1
      }
    }
  })
}else{
  await prisma.cartItem.create({
    data:{
      cartId:existCart.id,
      productId:prodcutId,
      quantity:1
    }
  })
}
return{
  success:true,
  message:"Product added to cart successfully"
}
}