"use client";
type Product={
  id:string,
  name:string,
  price:number,
  salePrice:number| null,
  rating:number,
  category:string,
images:string[],
}
type Props={
  relatedProducts:Product[]
}
export default  function RelatedProducts({relatedProducts}:Props) {
  return(
  <p>This is relatedProducts</p>
  )
}