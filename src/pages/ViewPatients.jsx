import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { getPatients } from "../services/hospitalService";

function ViewPatients() {
  const patients = getPatients();

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Navbar />

        <div className="container mt-4">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Patient Records</h3>
            </div>

            <div className="card-body">

              {patients.length === 0 ? (
                <div className="alert alert-warning text-center">
                  No Patients Available
                </div>
              ) : (
                <table className="table table-hover table-bordered align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Patient ID</th>
                      <th>Name</th>
                      <th>Age</th>
                      <th>Disease</th>
                      <th>Status</th>
                      <th>Doctor</th>
                    </tr>
                  </thead>

                  <tbody>
                    {patients.map((patient) => (
                      <tr key={patient.patientId}>
                        <td>{patient.patientId}</td>
                        <td>{patient.name}</td>
                        <td>{patient.age}</td>
                        <td>{patient.disease}</td>

                        <td>
                          {patient.status === "ADMITTED" ? (
                            <span className="badge bg-success">
                              ADMITTED
                            </span>
                          ) : (
                            <span className="badge bg-danger">
                              DISCHARGED
                            </span>
                          )}
                        </td>

                        <td>{patient.doctor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewPatients;