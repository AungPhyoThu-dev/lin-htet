import ProductDetailClient from "@/components/ProdcutDetailClient";
import RelatedProducts from "./RelatedProductsClient";
import { prisma } from "@/lib/prisma";

export default async function ProductDetail({id}:{id:string}){
  const product=await prisma.product.findUnique({
    where:{id}
  });
   if (!product) {
    return <div>Product not found</div>;
  }
console.log(product)
const relatedProducts=await prisma.product.findMany({
  where:{
    category:product.category,
    id:{
      not:product.id
    },
    isActive:true,
    stock:{
      gt:0
    }
  },
  
})
if(!relatedProducts){
  return<div>RelatedProducts not found</div>
}

  return(
    <>
      <ProductDetailClient product={product}/>
      <RelatedProducts relatedProducts={relatedProducts}/>
    </>

  )
}