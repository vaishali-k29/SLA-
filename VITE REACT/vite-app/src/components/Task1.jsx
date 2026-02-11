import { useEffect, useState } from "react";
function Task1(){
    const[ipText,setipText] = useState("")
    const [show,setShow]=useState(false)
    useEffect(()=>{
        if(ipText === ""){
            setShow(false)
        }
        else{
            setShow(true)
        }

    })
   
    return(
        <>
        <input type="text"  value={ipText} onChange={(e)=> setipText(e.target.value)}/>
        {show && <button>press</button>}
        
        </>
    )
}
export default Task1;

// import { useState } from "react";
// function Task1(){
//     const [inputText,setinputText] = useState("")
//     return(
//         <>
//         <input type="text" value={inputText} onChange={(e)=>setinputText(e.target.value)}/>
//         {inputText != "" ? <button>click me</button> : "type something"}
//         </>
//     )
// }
// export default Task1;