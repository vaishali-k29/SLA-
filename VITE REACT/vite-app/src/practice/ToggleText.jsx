import { useState } from "react";

function ToggleText(){
    const [btn,setBtn] = useState("Hello")
    function handleClick(){
        setBtn ( btn === "Hello" ? "Hi" : "Hello")
    }
    return(
        <>
        <h2>{btn}</h2>
        <button type="submit" onClick={handleClick}>change</button>
        </>
    )
}
export default ToggleText;


