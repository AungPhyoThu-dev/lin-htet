import { ProductAutoScrollPage } from "./ProductAutoScroll";
import AllProducts from "./AllProducts";

export default async function Products(){
    return(
        <div>
            <ProductAutoScrollPage/>
            <div>
                <AllProducts/>
            </div>
        </div>
        
        
    )
}