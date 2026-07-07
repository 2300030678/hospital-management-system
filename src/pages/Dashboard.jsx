import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import { getPatients, getDoctorAvailability } from "../services/hospitalService";

function Dashboard() {
  const patients = getPatients();

  // recent patients list
  const recentPatients = patients.slice(0, 6);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Navbar />
        <div className="dashboard-main">
          <DashboardCards />

          <div className="row gx-4 mt-4">
            <div className="col-12">
              <div className="card-soft chart-card">
                <div className="card-title">Top Doctors and Specializations</div>
                <div className="doctors-panel">
                  {getDoctorAvailability().slice(0, 6).map((doctor) => {
                    const statusColor = doctor.status === 'Available' ? '#2ecc71' : doctor.status === 'Busy' ? '#f39c12' : '#e74c3c';
                    return (
                      <div key={doctor.staffId} className="doctor-row">
                        <div style={{ flex: '0 0 12px' }}>
                          <span className="doctor-dot" style={{ background: statusColor }}></span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div className="doctor-name">{doctor.name}</div>
                          <div className="doctor-role">{doctor.specialization}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 700, color: statusColor }}>{doctor.status}</div>
                          <div style={{ color: 'var(--muted)' }}>{doctor.rating}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="card-soft mt-4">
            <div className="card-title">Recent Patients</div>
            <div className="table-responsive">
              <table className="table recent-table align-middle mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Disease</th>
                    <th>Status</th>
                    <th>Doctor</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPatients.map((patient) => (
                    <tr key={patient.patientId}>
                      <td>{patient.patientId}</td>
                      <td>{patient.name}</td>
                      <td>{patient.age || "N/A"}</td>
                      <td>{patient.disease}</td>
                      <td>
                        <span className="status-pill">{patient.status}</span>
                      </td>
                      <td>{patient.doctor || "Not Assigned"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

