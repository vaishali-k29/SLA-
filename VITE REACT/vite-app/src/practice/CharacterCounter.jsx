import { useState } from "react";

function CharacterCounter(){
    const [text,setText] = useState("")
    return(
        <>
        <input type="text" placeholder="type something" value={text} onChange={(e)=>setText(e.target.value)} />
        {text.length}
        </>
    )
}
export default CharacterCounter;

