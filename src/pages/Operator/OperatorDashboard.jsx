import { Link } from "react-router-dom";
import OperatorDashboardLayout from "../../components/layout/OperatorDashboardLayout";
import {
  FaUserInjured,
  FaClipboardList,
  FaCalendarCheck,
  FaUserMd,
} from "react-icons/fa";

function OperatorDashboard() {
  return (
    
    <OperatorDashboardLayout>
      <h2 className="fw-bold mb-2">Operator Dashboard</h2>

      <p className="text-muted">
        Welcome to the Telemedicine Operator Dashboard
      </p>

      {/* Dashboard Cards */}
      <div className="row g-4 mt-2">

        {/* Patients */}
        <div className="col-lg-3 col-md-6">
          <Link
            to="/patients"
            className="text-decoration-none"
          >
            <div
              className="card border-0 shadow h-100 text-center p-4"
              style={{ cursor: "pointer" }}
            >
              <FaUserInjured
                size={40}
                className="text-primary mx-auto mb-3"
              />

              <h2 className="fw-bold text-primary">250</h2>

              <h6 className="text-dark">
                Total Patients
              </h6>
            </div>
          </Link>
        </div>

        {/* Pending */}
        <div className="col-lg-3 col-md-6">
          <Link
            to="/pending-requests"
            className="text-decoration-none"
          >
            <div
              className="card border-0 shadow h-100 text-center p-4"
              style={{ cursor: "pointer" }}
            >
              <FaClipboardList
                size={40}
                className="text-warning mx-auto mb-3"
              />

              <h2 className="fw-bold text-warning">18</h2>

              <h6 className="text-dark">
                Pending Requests
              </h6>
            </div>
          </Link>
        </div>

        {/* Appointments */}
        <div className="col-lg-3 col-md-6">
          <Link
            to="/appointments"
            className="text-decoration-none"
          >
            <div
              className="card border-0 shadow h-100 text-center p-4"
              style={{ cursor: "pointer" }}
            >
              <FaCalendarCheck
                size={40}
                className="text-success mx-auto mb-3"
              />

              <h2 className="fw-bold text-success">45</h2>

              <h6 className="text-dark">
                Today's Appointments
              </h6>
            </div>
          </Link>
        </div>

        {/* Doctors */}
        <div className="col-lg-3 col-md-6">
          <Link
            to=""
            className="text-decoration-none"
          >
            <div
              className="card border-0 shadow h-100 text-center p-4"
              style={{ cursor: "pointer" }}
            >
              <FaUserMd
                size={40}
                className="text-danger mx-auto mb-3"
              />

              <h2 className="fw-bold text-danger">12</h2>

              <h6 className="text-dark">
                Available Doctors
              </h6>
            </div>
          </Link>
        </div>

      </div>

      {/* Pending Registration Table */}
      <div className="card shadow border-0 mt-5">
        <div className="card-header bg-white">
          <h5 className="mb-0">
            Pending Patient Registrations
          </h5>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Patient Name</th>
                <th>NIC</th>
                <th>Mobile</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>1</td>
                <td>Kamal Perera</td>
                <td>199912345678</td>
                <td>0771234567</td>
                <td>
                  <span className="badge bg-warning">
                    Pending
                  </span>
                </td>

                <td>
                  <button className="btn btn-success btn-sm me-2">
                    Approve
                  </button>

                  <button className="btn btn-danger btn-sm">
                    Reject
                  </button>
                </td>
              </tr>

              <tr>
                <td>2</td>
                <td>Nimal Silva</td>
                <td>200012345678</td>
                <td>0719876543</td>
                <td>
                  <span className="badge bg-warning">
                    Pending
                  </span>
                </td>

                <td>
                  <button className="btn btn-success btn-sm me-2">
                    Approve
                  </button>

                  <button className="btn btn-danger btn-sm">
                    Reject
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </OperatorDashboardLayout>
  );
}

export default OperatorDashboard;