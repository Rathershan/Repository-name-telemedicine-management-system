import DoctorDashboardLayout from "../../components/layout/DoctorDashboardLayout";
import {
  FaCalendarCheck,
  FaClock,
  FaUserInjured,
  FaNotesMedical,
} from "react-icons/fa";

function DoctorDashboard() {
  return (
    <DoctorDashboardLayout>

      {/* Page Title */}
      <div className="mb-4">
        <h2 className="fw-bold">Welcome, Dr. Silva 👨‍⚕️</h2>
        <p className="text-muted">
          Manage your appointments and consultations.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="row g-4">

        <div className="col-lg-3 col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <FaCalendarCheck size={40} className="text-primary mb-3" />
              <h3 className="fw-bold">12</h3>
              <p className="mb-0">Today's Appointments</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <FaClock size={40} className="text-success mb-3" />
              <h3 className="fw-bold">8</h3>
              <p className="mb-0">Available Slots</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <FaUserInjured size={40} className="text-warning mb-3" />
              <h3 className="fw-bold">5</h3>
              <p className="mb-0">Patients Waiting</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <FaNotesMedical size={40} className="text-danger mb-3" />
              <h3 className="fw-bold">20</h3>
              <p className="mb-0">Consultations</p>
            </div>
          </div>
        </div>

      </div>

      {/* Today's Overview */}
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Today's Overview</h5>
        </div>

        <div className="card-body">
          <ul className="mb-0">
            <li>Today's Appointments : 12</li>
            <li>Waiting Patients : 5</li>
            <li>Available Time Slots : 8</li>
            <li>Completed Consultations : 7</li>
          </ul>
        </div>
      </div>

    </DoctorDashboardLayout>
  );
}

export default DoctorDashboard;