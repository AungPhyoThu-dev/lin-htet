"use client";
import { Card, CardHeader,CardTitle,CardContent,CardAction } from "./ui/card";
import { Button } from "./ui/button";
import AddToCart from "./AddToCart";
import Image from "next/image";
import Link from "next/link";
import{toast} from "sonner";
import { Flame,Star,ArrowRight,ShoppingCart } from "lucide-react";
type product={
  id:string
  name:string
  price:number
  salePrice:number|null
  images:string[],
  rating:number,
  category:string,
  description:string

}
type Props={
  discountProducts:product[]
}

export default function DiscountPage({discountProducts}:Props){
const handleClick=async(prodcutId:string)=>{
  try {
      const result=await AddToCart(prodcutId);
  if(!result.success){
   
toast.error(result.message);
    return;
    

  }
     toast.success(result.message);
  } catch (error) {
     toast.error("Something went wrong. Please try again.");
  }

 }
  return(
    <section className="sm:mt-5 mt-3">
      <div className="flex justify-center ">
        <div className="flex flex-col items-center">
          <div className="flex flex-row gap-2">
              <h1 className="text-2xl sm:text-4xl font-bold text-gray-600">Flash Sale</h1>
                   <Flame className="text-orange-500 fill-orange-500 mt-1.5" size={30} />
          </div>
           
         <p className="text-center text-sm text-gray-500 mt-2 "> Do not miss out on our exclusive deals!</p>
        </div>
      
      </div>
     <div className="w-[95%] sm:w-[90%] lg:w-[1300px] xl:w-[1300px] mx-auto mt-2 sm:mt-4 ">
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
{discountProducts.slice(0, 8).map((product)=>{
  const discountPrice=product.salePrice?Math.round(((product.price-product.salePrice)/product.price)*100):0;
  return(
    <div key={product.id}>
      <Link href={`/shop/products/${product.id}`} className="group-block">
       <Card className="w-full h-auto overflow-hidden gap-2 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 ">
        <CardHeader>
          <CardTitle className="border w-[45px] rounded-lg text-white bg-orange-600 ">-{discountPrice}%</CardTitle>
<CardAction>
  <div className="flex items-center gap-1 text-sm mt-0.5">
    <Star
      size={15}
      className="fill-yellow-400 text-yellow-400"
    />
    <span className="font-semibold text-gray-700">
      {product.rating.toFixed(1)}
    </span>
  </div>
</CardAction>
        </CardHeader>
        <CardContent className="p-3">
          <div className="relative w-full h-28 sm:h-40">
              <Image   
          
     src={product.images[0]}
      alt={product.name}
      fill
      unoptimized
      className="object-contain w-full"
     />
          </div>
          <div className="inline-flex items-center rounded-full bg-orange-100 text-gray-600 px-1 py-1 text-[11px] sm:text-xs font-semibold mt-3">
            {product.category
}
          </div>
        <CardTitle className=" font-bold mt-1 text-[14px] sm:text-[17px] ">{product.name}</CardTitle>
        <div className="text-xs sm:text-sm text-gray-500 line-clamp-1 sm:line-clamp-2 mt-1">
          {product.description}
          </div>
        <div className=" my-auto mt-2">
       <span className="text-orange-500 font-bold sm:text-lg text-[15px] mr-1 sm:mr-2">${product.salePrice}</span>
          <span className="text-gray-500 sm:text-sm text-[12px] line-through">${product.price}</span>
        </div>
        </CardContent>
        
     <div className="w-[130px] sm:w-[180px] mx-auto p-1 border rounded-lg bg-blue-500 text-white text-center">
  <Button  onClick={(e)=>{
      e.preventDefault();
e.stopPropagation();
handleClick(product.id);

  }} className="w-[90%] ">
    Add To Cart
    <ShoppingCart/>
  </Button>
</div>

      
      </Card></Link>
     
    </div>
  )
})}

</div>
<div className="flex justify-center mt-2 sm:mt-5 cursor-pointer transition-all duration-200 hover:-translate-y-1">
  <Link href="/shop/products" className="border bg-orange-500 text-white rounded-lg p-2 w-[130px]">
    <Button >See All Deal <ArrowRight/></Button>
  </Link>

</div>

     </div>
    </section>

  )
}