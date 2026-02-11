// import { useState } from "react";

// function LoginValidation(){
//     const [name,setName] = useState("");
//     const [pass,setPass] = useState("");
//     function handleSubmit(e){
//         e.preventDefault();
//      name === "admin" && pass === "123" ? alert("Login Sucessful") : alert("Invalid Credentials");
//     }
//     return(
//         <>
//         <form onSubmit={handleSubmit}>
//             <label>Name</label>
//             <input type="text" placeholder="Enter Your Name" value={name} onChange={(e)=>setName(e.target.value)} />
//             <label >Password</label>
//             <input type="number" value={pass} onChange={(e)=>setPass(e.target.value)}/>
//             <button type="submit">Login</button>
//         </form>
//         </>
//     )
// }
// export default LoginValidation;