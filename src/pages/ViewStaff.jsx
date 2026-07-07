import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { getDoctorAvailability } from "../services/hospitalService";

function ViewStaff() {
  const doctors = getDoctorAvailability().slice(0, 6);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Navbar />
        <div className="container mt-4">
          <div className="card shadow p-4">
            <h2>Hospital Staff</h2>
            <table className="table table-bordered table-hover mt-4 doctor-table">
              <thead className="table-primary">
                <tr>
                  <th>Doctor ID</th>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Status</th>
                  <th>Patient Rating</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doctor) => (
                  <tr key={doctor.staffId}>
                    <td>{doctor.staffId}</td>
                    <td>{doctor.name}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.status}</td>
                    <td>{doctor.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewStaff;
