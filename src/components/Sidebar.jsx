import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        padding: "34px 20px",
        background: "#0B5FB8",
        color: "white",
        boxShadow: "4px 0 15px rgba(0, 0, 0, 0.08)",
      }}
    >
      <h2 className="mb-5" style={{ fontSize: "28px", fontWeight: "800", textAlign: "center" }}>🏥 HMS</h2>

      <div className="d-grid gap-3">

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/dashboard">
          Dashboard
        </Link>

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/add-patient">
          Add Patient
        </Link>

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/add-staff">
          Add Staff
        </Link>

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/admit">
          Admit Patient
        </Link>

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/assign">
          Assign Doctor
        </Link>

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/discharge">
          Discharge Patient
        </Link>

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/patients">
          View Patients
        </Link>

        <Link className="btn sidebar-btn btn-light" style={{ fontWeight: "700" }} to="/staff">
          View Staff
        </Link>

      </div>
    </div>
  );
}

export default Sidebar;