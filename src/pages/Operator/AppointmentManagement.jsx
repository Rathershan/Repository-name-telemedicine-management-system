import OperatorDashboardLayout from "../../components/layout/OperatorDashboardLayout";
import { FaSearch, FaEye, FaCheck, FaTimes } from "react-icons/fa";

function AppointmentManagement() {
  return (
    <OperatorDashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Appointment Management</h2>
          <p className="text-muted">
            Manage patient appointments
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-md-4">
              <div className="input-group">
                <span className="input-group-text">
                  <FaSearch />
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search Patient..."
                />
              </div>
            </div>

            <div className="col-md-3">
              <input
                type="date"
                className="form-control"
              />
            </div>

            <div className="col-md-3">
              <select className="form-select">
                <option>All Doctors</option>
                <option>Dr. Silva</option>
                <option>Dr. Perera</option>
              </select>
            </div>

            <div className="col-md-2">
              <button className="btn btn-secondary w-100">
                Reset
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Appointment Table */}
      <div className="card shadow border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">

            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>A001</td>
                <td>Rathershan</td>
                <td>Dr. Silva</td>
                <td>08-08-2026</td>
                <td>10:00 AM</td>

                <td>
                  <span className="badge bg-warning">
                    Pending
                  </span>
                </td>

                <td className="text-center">

                  <button className="btn btn-info btn-sm me-2">
                    <FaEye />
                  </button>

                  <button className="btn btn-success btn-sm me-2">
                    <FaCheck />
                  </button>

                  <button className="btn btn-danger btn-sm">
                    <FaTimes />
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

export default AppointmentManagement;