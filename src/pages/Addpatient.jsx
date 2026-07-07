import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import { addPatient } from "../services/hospitalService";

function AddPatient() {

    const [patient,setPatient]=useState({
        patientId:"",
        name:"",
        age:"",
        disease:""
    });

    const save=()=>{

        const res=addPatient(patient);

        if(res.success){

            Swal.fire("Success","Patient Added Successfully","success");

            setPatient({
                patientId:"",
                name:"",
                age:"",
                disease:""
            });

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

<h2>Add Patient</h2>

<input
className="form-control mt-3"
placeholder="Patient ID"
value={patient.patientId}
onChange={(e)=>setPatient({...patient,patientId:e.target.value})}
/>

<input
className="form-control mt-3"
placeholder="Name"
value={patient.name}
onChange={(e)=>setPatient({...patient,name:e.target.value})}
/>

<input
className="form-control mt-3"
placeholder="Age"
value={patient.age}
onChange={(e)=>setPatient({...patient,age:e.target.value})}
/>

<input
className="form-control mt-3"
placeholder="Disease"
value={patient.disease}
onChange={(e)=>setPatient({...patient,disease:e.target.value})}
/>

<button
className="btn btn-primary mt-4"
onClick={save}
>

Save Patient

</button>

</div>

</div>

</div>

</div>

    )

}

export default AddPatient;