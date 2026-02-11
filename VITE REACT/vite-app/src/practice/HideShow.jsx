import { useState } from "react";

function HideShow(){
    const [visible,setVisible] = useState(true);
    function handleClick(){
        setVisible(!visible)
    }
    return(
        <>
        <button type="submit" onClick={handleClick} >click me</button>
        {visible && <p>This is paragraph</p>}
        </>
    )
}
export default HideShow;


