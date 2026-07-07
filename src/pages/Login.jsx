import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Login(){

const navigate=useNavigate();

const[user,setUser]=useState("");

const[pass,setPass]=useState("");

const login=()=>{

if(user==="admin" && pass==="admin123"){

Swal.fire({

icon:"success",

title:"Login Successful"

});

navigate("/dashboard");

}
else{

Swal.fire({

icon:"error",

title:"Invalid Credentials"

});

}

}

return(

<div
className="d-flex justify-content-center align-items-center"
style={{height:"100vh",background:"#eef4ff"}}
>

<div className="card shadow p-5" style={{width:"400px"}}>

<h2 className="text-center mb-4">

🏥 Hospital Management

</h2>

<input

className="form-control"

placeholder="Username"

value={user}

onChange={(e)=>setUser(e.target.value)}

/>

<input

type="password"

className="form-control mt-3"

placeholder="Password"

value={pass}

onChange={(e)=>setPass(e.target.value)}

/>

<button

className="btn btn-primary mt-4"

onClick={login}

>

Login

</button>

</div>

</div>

)

}

export default Login;