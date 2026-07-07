import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddPatient from "./pages/AddPatient";
import AddStaff from "./pages/AddStaff";
import AdmitPatient from "./pages/AdmitPatient";
import AssignDoctor from "./pages/AssignDoctor";
import DischargePatient from "./pages/DischargePatient";
import ViewPatients from "./pages/ViewPatients";
import ViewStaff from "./pages/ViewStaff";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-patient" element={<AddPatient />} />
        <Route path="/add-staff" element={<AddStaff />} />
        <Route path="/admit" element={<AdmitPatient />} />
        <Route path="/assign" element={<AssignDoctor />} />
        <Route path="/discharge" element={<DischargePatient />} />
        <Route path="/patients" element={<ViewPatients />} />
        <Route path="/staff" element={<ViewStaff />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;