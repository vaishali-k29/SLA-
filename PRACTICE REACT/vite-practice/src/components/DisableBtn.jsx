import { useState } from "react";

function DisableBtn(){
    const [text,setText] = useState("")
    return(
        <>
        <input type="text" placeholder="Type Something.." value={text} onChange={(e)=>setText(e.target.value)}/>
        {/* <button disabled={text === ""}>click me</button> */}
        {text !== "" && <button>Click me</button>}
        </>
    )
}
export default DisableBtn;
