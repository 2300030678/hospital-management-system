import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import { admitPatient } from "../services/hospitalService";

function AdmitPatient(){

const[id,setId]=useState("");

const admit=()=>{

const res=admitPatient(id);

if(res.success){

Swal.fire("Success","Patient Admitted","success");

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

<h2>Admit Patient</h2>

<input
className="form-control mt-3"
placeholder="Patient ID"
value={id}
onChange={(e)=>setId(e.target.value)}
/>

<button
className="btn btn-primary mt-4"
onClick={admit}
>

Admit

</button>

</div>

</div>

</div>

</div>

)

}

export default AdmitPatient;