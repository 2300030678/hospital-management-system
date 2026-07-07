import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import { addStaff } from "../services/hospitalService";

function AddStaff(){

const [staff,setStaff]=useState({

staffId:"",
name:"",
role:"Doctor"

});

const save=()=>{

const res=addStaff(staff);

if(res.success){

Swal.fire("Success","Staff Added","success");

setStaff({

staffId:"",
name:"",
role:"Doctor"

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

<h2>Add Staff</h2>

<input
className="form-control mt-3"
placeholder="Staff ID"
value={staff.staffId}
onChange={(e)=>setStaff({...staff,staffId:e.target.value})}
/>

<input
className="form-control mt-3"
placeholder="Name"
value={staff.name}
onChange={(e)=>setStaff({...staff,name:e.target.value})}
/>

<select
className="form-control mt-3"
value={staff.role}
onChange={(e)=>setStaff({...staff,role:e.target.value})}
>

<option>Doctor</option>
<option>Nurse</option>
<option>Receptionist</option>

</select>

<button
className="btn btn-success mt-4"
onClick={save}
>

Save Staff

</button>

</div>

</div>

</div>

</div>

)

}

export default AddStaff;