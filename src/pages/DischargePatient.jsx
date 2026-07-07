import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import { dischargePatient } from "../services/hospitalService";

function DischargePatient(){

const[id,setId]=useState("");

const discharge=()=>{

const res=dischargePatient(id);

if(res.success){

Swal.fire("Success","Patient Discharged","success");

}else{

Swal.fire("Error",res.message,"error");

}

}

return(

<div className="d-flex">

<Sidebar/>

<div className="flex-grow-1">

<Navbar/>

<div className="container mt-4">

<div className="card shadow p-4">

<h2>Discharge Patient</h2>

<input
className="form-control mt-3"
placeholder="Patient ID"
value={id}
onChange={(e)=>setId(e.target.value)}
/>

<button
className="btn btn-danger mt-4"
onClick={discharge}
>

Discharge

</button>

</div>

</div>

</div>

</div>

)

}

export default DischargePatient;