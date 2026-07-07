import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import { assignDoctor, getAvailableDoctors, getDoctorAvailability } from "../services/hospitalService";

function AssignDoctor(){

  const [id, setId] = useState("");
  const [doctor, setDoctor] = useState("");

  const availableDoctors = getAvailableDoctors();
  const allDoctors = getDoctorAvailability();

const assign=()=>{

const res=assignDoctor(id,doctor);

if(res.success){

Swal.fire("Success","Doctor Assigned","success");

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

<h2>Assign Doctor</h2>

<input
className="form-control mt-3"
placeholder="Patient ID"
value={id}
onChange={(e)=>setId(e.target.value)}
/>

<select
  className="form-control mt-3"
  value={doctor}
  onChange={(e)=>setDoctor(e.target.value)}
>
  <option value="">Select Available Doctor</option>
  {availableDoctors.length === 0 ? (
    <option value="" disabled>No available doctor right now</option>
  ) : (
    availableDoctors.map((d) => (
      <option key={d.staffId} value={d.name}>
        {`${d.name} — ${d.specialization} (${d.status})`}
      </option>
    ))
  )}
</select>
<div className="mt-3">
  <strong>Current Doctor Status</strong>
  <div className="doctors-panel mt-2">
    {allDoctors.map((d) => (
      <div key={d.staffId} className="doctor-row">
        <div style={{ flex: '0 0 12px' }}>
          <span className="doctor-dot" style={{ background: d.status === 'Available' ? '#2ecc71' : d.status === 'Busy' ? '#f39c12' : '#e74c3c' }}></span>
        </div>
        <div style={{ flex: 1 }}>
          <div className="doctor-name">{d.name}</div>
          <div className="doctor-role">{d.specialization}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700, color: d.status === 'Available' ? '#2ecc71' : d.status === 'Busy' ? '#f39c12' : '#e74c3c' }}>{d.status}</div>
        </div>
      </div>
    ))}
  </div>
</div>

<button
className="btn btn-warning mt-4"
onClick={assign}
>

Assign

</button>

</div>

</div>

</div>

</div>

)

}

export default AssignDoctor;