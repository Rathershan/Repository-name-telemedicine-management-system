import PatientDashboardLayout from "../../components/layout/PatientDashboardLayout";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarCheck,
  FaFileMedical,
  FaPills,
  FaBell,
} from "react-icons/fa";

function PatientDashboard() {

  const navigate = useNavigate();

  return (
    
    <PatientDashboardLayout>
      <div className="mb-4">
        <h2 className="fw-bold">
          Welcome, Rathershan 👋
        </h2>

        <p className="text-muted">
          Manage your appointments, medical records and prescriptions.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="row g-4">

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <FaCalendarCheck
                size={40}
                className="text-primary mb-3"
              />

              <h3 className="fw-bold text-primary">3</h3>

              <p>Appointments</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <FaFileMedical
                size={40}
                className="text-success mb-3"
              />

              <h3 className="fw-bold text-success">12</h3>

              <p>Medical Records</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <FaPills
                size={40}
                className="text-warning mb-3"
              />

              <h3 className="fw-bold text-warning">5</h3>

              <p>Prescriptions</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">
              <FaBell
                size={40}
                className="text-danger mb-3"
              />

              <h3 className="fw-bold text-danger">2</h3>

              <p>Notifications</p>
            </div>
          </div>
        </div>

      </div>

      {/* Upcoming Appointment */}
      <div className="card shadow border-0 mt-5">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">
            Upcoming Appointment
          </h5>
        </div>

        <div className="card-body">

          <h4>Dr. Silva</h4>

          <p>
            Date : 08 August 2026
          </p>

          <p>
            Time : 10:00 AM
          </p>

          <span className="badge bg-success">
            Confirmed
          </span>

          <div className="mt-3">
            <button 
              className="btn btn-primary"
              onClick={() => navigate("/patient-consultation")} >             
                 Join Consultation
            </button>
          </div>

        </div>
      </div>

    </PatientDashboardLayout>
  );
}

export default PatientDashboard;