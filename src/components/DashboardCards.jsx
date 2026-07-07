import { getPatients, getStaff } from "../services/hospitalService";

function DashboardCards() {
  const patients = getPatients();
  const staff = getStaff();
  const admitted = patients.filter((p) => p.status === "ADMITTED").length;

  const totalDoctors = staff.length;
  const totalPatients = patients.length;
  const scheduleCount = admitted;
  const bedsAvailable = Math.max(0, 50 - admitted);

  return (
    <div className="dashboard-grid">
      <div className="metric-card primary">
        <div>
          <p>Total Doctors</p>
          <h2>{totalDoctors}</h2>
        </div>
        <div className="metric-card-icon">👨‍⚕️</div>
      </div>

      <div className="metric-card secondary">
        <div>
          <p>Total Patients</p>
          <h2>{totalPatients}</h2>
        </div>
        <div className="metric-card-icon">👥</div>
      </div>

      <div className="metric-card primary">
        <div>
          <p>Schedule</p>
          <h2>{scheduleCount}</h2>
        </div>
        <div className="metric-card-icon">📆</div>
      </div>

      <div className="metric-card secondary">
        <div>
          <p>Beds Available</p>
          <h2>{bedsAvailable}</h2>
        </div>
        <div className="metric-card-icon">🛏️</div>
      </div>
    </div>
  );
}

export default DashboardCards;
