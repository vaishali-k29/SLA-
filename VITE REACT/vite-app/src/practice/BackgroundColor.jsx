import { useState } from "react";

function BackgroundColor(){
    const [color,setColor] = useState("white")
    return(
        <div style={{background:color,height:"100vh", width:"100vw",textAlign:"center"}} >
        <button onClick={()=>setColor("purple")}>Purple</button>
        <button onClick={()=>setColor("blue")}>Blue</button>
        <button onClick={()=>setColor("green")}>Green</button>
        </div>
    )
}
export default BackgroundColor;

