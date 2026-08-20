import PatientDashboardLayout from "../../components/layout/PatientDashboardLayout";
import { FaSearch, FaEye, FaVideo } from "react-icons/fa";

function MyAppointments() {
  return (
    <PatientDashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">My Appointments</h2>
          <p className="text-muted">
            View your scheduled appointments
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <div className="input-group">

            <span className="input-group-text">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search Appointment..."
            />

          </div>

        </div>
      </div>

      {/* Table */}
      <div className="card shadow border-0">
        <div className="table-responsive">

          <table className="table table-hover align-middle mb-0">

            <thead className="table-primary">
              <tr>
                <th>ID</th>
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
                <td>Dr. Silva</td>
                <td>08-08-2026</td>
                <td>10:00 AM</td>

                <td>
                  <span className="badge bg-success">
                    Confirmed
                  </span>
                </td>

                <td className="text-center">

                  <button className="btn btn-info btn-sm me-2">
                    <FaEye />
                  </button>


                </td>

              </tr>

            </tbody>

          </table>

        </div>
      </div>

    </PatientDashboardLayout>
  );
}

export default MyAppointments;