import PatientDashboardLayout from "../../components/layout/PatientDashboardLayout";
import { FaSearch, FaEye, FaDownload } from "react-icons/fa";

function Prescriptions() {
  return (
    <PatientDashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">My Prescriptions</h2>
          <p className="text-muted">
            View and download your prescriptions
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
              placeholder="Search prescriptions..."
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
                <th>Prescription ID</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Diagnosis</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>PR001</td>
                <td>Dr. Silva</td>
                <td>08-08-2026</td>
                <td>Hypertension</td>

                <td className="text-center">
                  <button className="btn btn-info btn-sm me-2">
                    <FaEye />
                  </button>

                  <button className="btn btn-success btn-sm">
                    <FaDownload />
                  </button>
                </td>
              </tr>

              <tr>
                <td>PR002</td>
                <td>Dr. Perera</td>
                <td>15-08-2026</td>
                <td>Sinus Infection</td>

                <td className="text-center">
                  <button className="btn btn-info btn-sm me-2">
                    <FaEye />
                  </button>

                  <button className="btn btn-success btn-sm">
                    <FaDownload />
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

export default Prescriptions;