import { useState } from "react"
import axios from 'axios'


function BookAppointment(){
    const[name,setName]=useState('')
    const[doctor,setDoctor]=useState('')
    const[disease,setDisease]=useState('')
    const[msg,setMsg]=useState('')
    function handleClick(){
        if(!name||!doctor||!disease){
            alert('fill this details')

        }
        let Data={
            patientname:name,
            doctorname:doctor,
            disease:disease
        }
        axios.post('https://dummyjson.com/posts',Data)
            .then(()=>setMsg('Appointment booked'))
    }
    return(
        <>
        <form>
            <h1>Appointment</h1>
             <input type="text"  placeholder="enter your name" value={name} onChange={(e)=>setName(e.target.value)}/>
             <select value={doctor} onChange={(e)=>setDoctor(e.target.value)}>
                <option value="">Select the doctor</option>
                <option value="Dr.Vaishu">Dr.Vaishu</option>
                <option value="Dr.Santhosh">Dr.Santhosh</option>
                <option value="Dr.Surya">Dr.Surya</option>
                <option value="Dr.Shobi">Dr.Shobi</option>
             </select>
              <p>Doctor Name: {doctor}</p>
           
             <input type="text" placeholder={"Enter your Problem here.."}value={disease} onChange={(e)=>setDisease(e.target.value)}  />
             <button type='submit'  onClick={handleClick}>Book Appointment</button>
             <p>{msg}</p>

        </form>
        </>
    )
}
export default BookAppointment;