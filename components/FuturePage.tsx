"use client"
import { Star,ArrowRight,Rocket } from "lucide-react"
import { Card,CardContent,CardHeader, } from "./ui/card";
import { Button } from "./ui/button";
import Link from "next/link";
import Image from "next/image";
import { Swiper,SwiperSlide } from "swiper/react";
import { Autoplay,Pagination,Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

type Product={
  id:string,
  name:string,
  price:number,
  images:string[],
  category:string,
  description:string

}
type Props={
  futureProducts:Product[]
}
export default function FuturePage({futureProducts}:Props){
 const furturedProducts=futureProducts.slice(0,3);
 const smallProdct=futureProducts.slice(3,7);

  return(
    <div className="w-[95%] sm:w-[90%] lg:w-[1300px] xl:w-[1300px] mx-auto mt-2 sm:mt-4 ">
      <div className="hidden sm:flex border w-[190px]  sm:p-3 p-2 rounded-2xl border-none flex bg-orange-400 gap-2">
        <Star className="fill-yellow-400 text-yellow-400"/>
        <p className="text-white">Future Collections</p>
      </div>
      <div className="mt-3 flex justify-between items-center">
        <div>
           <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Future Products</h1>
              <p className="text-gray-500 text-xs sm:text-sm mt-2">
            Discover the next generation of innovation.
          </p>
        </div>
    
     <Link href="/shop/products" className="p-1  rounded-xl  bg-blue-400 text-white">
     <Button >See All <ArrowRight/></Button>
     </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mt-5">
        {futureProducts.length>0&&(
   <Card className="lg:col-span-3 overflow-hidden bg-gradient-to-br from-orange-100 to-orange-50 border-none shadow-md">
          <CardContent className="h-[350px]">
            <div>
<div className="flex  p-1 w-[110px] rounded-xl gap-1 bg-[#2196F3] text-white items-center">
  <Rocket />
  <p className="text-[13px]">Future Pick</p>
</div>
<div>
  {futureProducts.length>0 && (
    <Swiper  modules={[Autoplay,Pagination,Navigation]} slidesPerView={1} spaceBetween={15}  autoplay={futureProducts.length>0?{delay:5000,disableOnInteraction:false}:false} pagination={{clickable:true}}  loop={furturedProducts.length>1} className="future-swiper">
{futureProducts.map((product)=>{
  return(
    <SwiperSlide key={product.id}>
      <div className="grid sm:h-[400px] h-[320px]  grid-cols-1  gap-4 sm:grid-cols-2">
        <div className="flex flex-col">
          <div className="mt-3 sm:mt-8">
              <p className="text-2xl sm:text-3xl font-bold text-gray-800 line-clamp-2">{product.name}</p>
          </div>
         <div className="border hidden sm:flex w-[70px] flex justify-center rounded-lg mt-3 text-blue-400">
          {product.category}
        </div>
           <div className="hidden sm:flex mt-4 line-clamp-2  sm:line-clamp-3">
          {product.description}
        </div>
       <p  className="text-1xl sm:text-2xl font-bold text-orange-500 mt-2 sm:mt-3">
        ${product.price}
       </p>
       <Link href="/shop/products"  className="sm:mt-3 mt-2 inline-flex  justify-center gap-2 rounded-xl bg-orange-500 px-3 sm:px-5 py-1 sm:py-2 text-sm font-semibold text-white shadow-md shadow-orange-200 transition-all duration-200 hover:bg-orange-600 hover:shadow-lg active:scale-95 w-[90px]">
       <Button>Buy Now</Button>
       </Link>
        </div>
       <div className="relative flex items-center justify-end sm:h-[250px] h-[160px] sm:mt-4">
{product.images?.[0] && (
  <Image src={product.images[0]} alt={product.name}   fill
    sizes="(max-width: 640px) 95vw, 350px, "
    
    className="object-contain "/>
)}
       </div>
      </div>
    </SwiperSlide>
  )
})}
    </Swiper>
  )}
</div>
            </div>

          </CardContent>

        </Card>
        )}
     
       
          <div className=" lg:col-span-2 grid grid-cols-2 gap-3">
               {smallProdct.map((product)=>{
            return(
              <Link key={product.id} href={`/shop/products/${product.id}`}>
              <Card  className="flex-1">
              <CardContent>
                <div className="flex  p-1 sm:w-[110px] w-[90px] rounded-xl gap-1 bg-[#2196F3] text-white items-center">
<Rocket />
<p className="text-[10px] sm:text-[12px]">Future Pick</p>
                </div>
                <div className="relative mt-3 flex h-[90px] w-full items-center justify-center">
                  <Image src={product.images[0]} alt={product.name}   
            sizes="(max-width: 640px) 95vw, 300px"
            fill
            className="object-contain "/>
          
                </div>
                  <div>
              <p className="mt-3 text-sm sm:text-base font-semibold text-gray-800 
              line-clamp-2 leading-6 hover:text-[#2196F3] transition-colors">{product.name}</p>
            </div>
            <div>
              <p className="text-orange-600 text-1xl font-bold">${product.price}</p>
            </div>
              </CardContent>
              </Card></Link>
             
            )
          })}
          </div>
       
       
      </div>
    </div>
  )
}