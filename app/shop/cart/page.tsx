import Cart from "@/components/Cart";
import { Suspense } from "react";
import Loading from "../products/loading";
export default function CartPage(){
  return(
    <Suspense fallback={<Loading/>}>
        <Cart/>
    </Suspense>
  )
}