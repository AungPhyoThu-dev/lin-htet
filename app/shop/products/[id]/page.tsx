import ProdcutDetail from "@/components/ProdcutDetail";
import { Suspense } from "react";
export default async function ProdcutDetalPage({params}:{params:Promise<{id:string}>}){
 return(
  <Suspense fallback={<p>Product is Loading ...</p>}>
    <ProductContent params={params}/>
  </Suspense>
 )
 async function ProductContent({params}:{
  params:Promise<{id:string}>
 }) {
  
    const{id}=await params;
 return   <ProdcutDetail id={id}/>
  
 }
}