let patients = JSON.parse(localStorage.getItem("patients")) || [];
let staff = JSON.parse(localStorage.getItem("staff")) || [];

const defaultDoctors = [
  { staffId: "DOC101", name: "Dr. Arjun Reddy", role: "Doctor", specialization: "Cardiologist" },
  { staffId: "DOC102", name: "Dr. Priya Sharma", role: "Doctor", specialization: "Neurologist" },
  { staffId: "DOC103", name: "Dr. Rahul Verma", role: "Doctor", specialization: "Orthopedic Surgeon" },
  { staffId: "DOC104", name: "Dr. Sneha Iyer", role: "Doctor", specialization: "Pediatrician" },
  { staffId: "DOC105", name: "Dr. Vikram Singh", role: "Doctor", specialization: "General Physician" },
  { staffId: "DOC106", name: "Dr. Meera Nair", role: "Doctor", specialization: "Gynecologist" },
];

const save = () => {
  localStorage.setItem("patients", JSON.stringify(patients));
  localStorage.setItem("staff", JSON.stringify(staff));
};

export const getPatients = () => patients;
export const getStaff = () => {
  return [...defaultDoctors, ...staff];
};

export const getDoctorAvailability = () => {
  const doctors = getStaff().filter((s) => s.role === "Doctor");
  return doctors.map((doctor) => {
    const assigned = patients.filter(
      (p) => p.doctor === doctor.name && p.status === "ADMITTED"
    ).length;
    let status = "Available";
    if (assigned === 1) status = "Busy";
    if (assigned >= 2) status = "In Surgery";
    return {
      ...doctor,
      assigned,
      status,
      rating: assigned === 0 ? "⭐ 4.9/5" : assigned === 1 ? "⭐ 4.8/5" : "⭐ 4.7/5",
    };
  });
};

export const getAvailableDoctors = () => {
  return getDoctorAvailability().filter((doctor) => doctor.status === "Available");
};

export const addPatient=(p)=>{
if(patients.find(x=>x.patientId===p.patientId))
return{success:false,message:"Patient ID Exists"};

 p.status="DISCHARGED";
 p.doctor="Not Assigned";
 if(!p.createdAt) p.createdAt = new Date().toISOString();

 patients.push(p);

save();

return{success:true};
};

export const addStaff=(s)=>{
if(staff.find(x=>x.staffId===s.staffId))
return{success:false,message:"Staff ID Exists"};

staff.push(s);

save();

return{success:true};
};

export const admitPatient=(id)=>{
const p=patients.find(x=>x.patientId==id);

if(!p)
return{success:false,message:"Patient Not Found"};

if(p.status==="ADMITTED")
return{success:false,message:"Already Admitted"};

p.status="ADMITTED";

save();

return{success:true};
};

export const dischargePatient=(id)=>{
const p=patients.find(x=>x.patientId==id);

if(!p)
return{success:false,message:"Patient Not Found"};

if(p.status==="DISCHARGED")
return{success:false,message:"Already Discharged"};

p.status="DISCHARGED";

p.doctor="Not Assigned";

save();

return{success:true};
};

export const assignDoctor=(id,doctor)=>{

const p=patients.find(x=>x.patientId==id);

if(!p)
return{success:false,message:"Patient Not Found"};

if(p.status!=="ADMITTED")
return{success:false,message:"Admit Patient First"};

p.doctor=doctor;

save();

return{success:true};

};