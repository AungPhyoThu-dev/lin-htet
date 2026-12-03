 "use client"
import { Swiper,SwiperSlide } from "swiper/react";
import { Autoplay,Pagination,Navigation } from "swiper/modules";
import { Card } from "./ui/card";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";
import { useEffect,useState } from "react";
const ImageArray=[
  
    {id:1,name:"Nike Air Max Pulse",href:"/images/product2.png",category:" Sneaker",description:"A stylish sneaker inspired by London's underground music scene, combining modern streetwear design with Air cushioning for everyday comfort.",price:99.99},
      {
    id: 2,
    name: "Nike Air Force 1",
    href: "/images/sneaker2.png",
    category: "Sneaker",
    description: "A timeless sneaker featuring a clean design, premium materials, and comfortable cushioning for everyday streetwear.",
    price: 109.99
  },
  {
    id: 3,
    name: "Nike Dunk Low",
    href: "/images/sneaker3.png",
    category: "Sneaker",
    description: "A classic low-top sneaker with a stylish silhouette, soft cushioning, and versatile design for everyday outfits.",
    price: 89.99
  },
  {
    id: 4,
    name: "Nike Air Jordan 1",
    href: "/images/sneaker4.png",
    category: "Sneaker",
    description: "An iconic basketball-inspired sneaker combining bold style, durable construction, and all-day comfort.",
    price: 129.99
  }
]
export  function  ProductAutoScrollPage() {
      const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
    return(
        <div>
            <div>
                <Card className="mx-auto w-full max-w-[850px] sm:mt-6  bg-gradient-to-br from-orange-100 to-orange-50  sm:h-[380px] h-[450px]">
    <Swiper modules={[Autoplay,Pagination,Navigation]} slidesPerView={1} spaceBetween={15} autoplay={{delay:5000,disableOnInteraction:false}} pagination={{clickable:true}} loop className="future-swiper h-full w-full">
                  
{ImageArray.map((image)=>{
    return(
        <SwiperSlide key={image.id}>
<div className="grid  min-w-0  h-[350px] w-full  grid-cols-1  gap-4 sm:grid-cols-2">
    <div className="flex w-full flex-col items-start    p-5">
 <div className="text-xl sm:text-2xl font-bold text-gray-800">
              <p className="text-1xl sm:text-1xl font-bold text-gray-800 ">{image.name}</p>
          </div>
       <div className="border  sm:flex w-[70px] flex justify-center rounded-lg mt-3 text-blue-400">
        {image.category}
        </div>  
            <div className=" sm:mt-8 mt-4 max-w-[350px] line-clamp-3 text-gray-600 text-sm leading-6">
          {image.description}
        </div>
        <div className="text-1xl sm:text-2xl font-bold text-orange-500 mt-2 sm:mt-12">
            <p>${image.price}</p>
        </div>
    </div>
    <div className="relative flex items-center justify-end sm:h-[250px] h-[160px] sm:mt-4 mx-auto   text-red-400">
       <Image
  src={image.href}
  alt={image.name}
  width={300}
  height={300}
/>
    </div>
</div>
        </SwiperSlide>
    )
})}
                  

                </Swiper>
                </Card>

            
            </div>
        </div>
    )
}