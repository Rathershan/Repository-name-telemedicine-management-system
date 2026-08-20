import OperatorDashboardLayout from "../../components/layout/OperatorDashboardLayout";
import { Link } from "react-router-dom";
import { FaSearch, FaEye, FaCheck, FaTimes } from "react-icons/fa";

function PendingRegistrations() {
  return (
    <OperatorDashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Pending Registrations</h2>
          <p className="text-muted">
            Verify newly registered patients
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-md-6">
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
              <button className="btn btn-secondary w-100">
                Reset Filter
              </button>
            </div>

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
                <th>Patient</th>
                <th>NIC</th>
                <th>Mobile</th>
                <th>Date</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>P001</td>
                <td>Rathershan</td>
                <td>199912345V</td>
                <td>0771234567</td>
                <td>06-08-2026</td>

                <td>
                  <span className="badge bg-warning">
                    Pending
                  </span>
                </td>

                <td className="text-center">

                  <Link
                    to="/patient-verification/P001"
                    className="btn btn-info btn-sm me-2"
                  >
                    <FaEye />
                  </Link>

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

export default PendingRegistrations;