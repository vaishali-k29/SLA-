import { useState } from "react"

function MyAppointment(){
    const[appointment,setAppointment]=useState([
        {id:1,name:'Kumar',doctor:'Dr.Vaishu'},
        {id:2,name:'Sundharamurthy',doctor:'Dr.Shobi'},
        {id:3,name:'Jothi',doctor:'Dr.Surya'},
        {id:4,name:'Jayanthi',doctor:'Dr.Santhosh'}
    ])
    function handleClick(id){
            const remove=appointment.filter(item=>item.id !== id)
            setAppointment(remove)
    }
    return(
        <>
        <table>
            <thead>
                <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Cancel</th>
                </tr>
            </thead>
            <tbody>
                {appointment.map((a)=>(
                    <tr key={a.id}>
                        <td>{a.id}</td>
                        <td>{a.name}</td>
                        <td>{a.doctor}</td>
                        <td><button onClick={()=>handleClick(a.id)}>cancel</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>
    )
}
export default MyAppointment;