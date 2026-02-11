import { useState } from "react";
import axios from 'axios';

function  LoginForm(){
    const [email,setEmail] = useState("");
    function handleClick(e){
        e.preventDefault()
        let userData={
            email : email
        }
    // axios.post("https://jsonplaceholder.typicode.com/posts",userData)
    // .then((response)=>{
    //     // console.log(response)
    //     console.log(response.data);
    // })

    axios.get("https://jsonplaceholder.typicode.com/posts",userData)
    .then((res)=>{
        console.log(res.data);
    })
    }
    return(
        <>
        <form onSubmit={handleClick}>
            <label>Email</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <button type="submit">Login</button>
        </form>
        </>
    )
}
export default LoginForm;