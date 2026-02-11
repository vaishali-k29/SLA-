import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const [name,setName] = useState("");
    const [mail,setMail] = useState("");
    const [pass,setPass] = useState("");
    const navi=useNavigate();
    function handle(){
        if (pass === "1234"){
            navi("/profile")
        }
        else{
            alert("u entered a wrong password")
        }
    } 

    
    return(
        <>
        <form action="" onSubmit={handle}>
            <label>Name</label>
            <input type="text"  placeholder="Enter the full name" value={name} onChange={(e)=>setName(e.target.value)}/>
            <br />
            <br />
            <label>Email</label>
            <input type="text" placeholder="@gmail.com" value={mail} onChange={(e)=>setMail(e.target.value)} />
            <br />
            <br />
            <label>Password</label>
            <input type="number" value={pass} onChange={(e)=>setPass(e.target.value)} />
            <br />
            <br />
            <button type="submit">Submit</button>
        </form>
        </>
    )
}
export default Login;