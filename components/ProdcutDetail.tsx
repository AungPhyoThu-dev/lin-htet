import ProductDetailClient from "@/components/ProdcutDetailClient";
import { prisma } from "@/lib/prisma";

export default async function ProductDetail({id}:{id:string}){
  const product=await prisma.product.findUnique({
    where:{id}
  });
   if (!product) {
    return <div>Product not found</div>;
  }
console.log(product)
  return(
  <ProductDetailClient product={product}/>
  )
}