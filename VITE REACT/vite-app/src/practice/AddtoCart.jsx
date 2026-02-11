import { useState } from "react";

function AddtoCart(){
    const products = ["Mobile","Headphone","Laptop"]
    const [cart,setCart] = useState(0)
    function addtocart(){
        setCart(cart+1)
    }
    return(
        <>
        {cart}
        {products.map((p,i)=>(
            <div key={i}>
                {p}
                <button onClick={addtocart}>Add to Card</button>
            </div>
        ))}
        </>
    )
}
export default AddtoCart;