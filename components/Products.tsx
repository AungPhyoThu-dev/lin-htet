import { ProductAutoScrollPage } from "./ProductAutoScroll";
import AllProducts from "./AllProducts";
import {prisma,} from "@/lib/prisma";
export default async function Products(){

const products=await prisma.product.findMany({
    where:{
        isActive:true,
        stock:{
            gt:0
        }
    }
})

    return(
        <div>
            <ProductAutoScrollPage/>
            <div>
                <AllProducts products={products}/>
            </div>
        </div>
        
        
    )
}