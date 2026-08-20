import OperatorDashboardLayout from "../../components/layout/OperatorDashboardLayout";
import { FaSearch, FaPlus, FaEye, FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

function PatientList() {
  return (
    <OperatorDashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0">Patient List</h2>
          <p className="text-muted">
            Manage all registered patients
          </p>
        </div>

        <Link to="/patient-registration">
          <button className="btn btn-primary">
            <FaPlus className="me-2" />
            New Patient
          </button>
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row g-3">

            <div className="col-lg-4">
              <div className="input-group">
                <span className="input-group-text">
                  <FaSearch />
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by Name, NIC or Mobile"
                />
              </div>
            </div>

            <div className="col-lg-2">
              <select className="form-select">
                <option>All Status</option>
                <option>Pending</option>
                <option>Active</option>
                <option>Rejected</option>
              </select>
            </div>

           
            <div className="col-lg-2">
              <input
                type="date"
                className="form-control"
              />
            </div>

            <div className="col-lg-2">
              <button className="btn btn-secondary w-100">
                Search
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Patient Table */}
      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Patient Name</th>
                <th>NIC</th>
                <th>Gender</th>
                <th>Mobile</th>
                <th>Status</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>P001</td>
                <td>Rathershan</td>
                <td>199912345V</td>
                <td>Male</td>
                <td>0771234567</td>

                <td>
                  <span className="badge bg-success">
                    Active
                  </span>
                </td>

                <td className="text-center">
  <Link
    to="/patients/P001"
    className="btn btn-sm btn-info me-2"
  >
    <FaEye />
  </Link>

  <button className="btn btn-sm btn-warning">
    <FaEdit />
  </button>
</td>
              </tr>

              <tr>
                <td>P002</td>
                <td>Kamal Perera</td>
                <td>200012345V</td>
                <td>Male</td>
                <td>0719876543</td>

                <td>
                  <span className="badge bg-warning">
                    Pending
                  </span>
                </td>
                   {/* back end conection */}
                {/* <Link to={`/patients/${patient.patient_id}`} className="btn btn-sm btn-info me-2">
                   <FaEye />
                  </Link> */}

                <td className="text-center">
                  <button className="btn btn-sm btn-info me-2">
                    <FaEye />
                  </button>

                  <button className="btn btn-sm btn-warning">
                    <FaEdit />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card-footer bg-white d-flex justify-content-between align-items-center">
          <small className="text-muted">
            Showing 1 to 2 of 2 patients
          </small>

          <nav>
            <ul className="pagination pagination-sm mb-0">
              <li className="page-item disabled">
                <button className="page-link">
                  Previous
                </button>
              </li>

              <li className="page-item active">
                <button className="page-link">
                  1
                </button>
              </li>

              <li className="page-item disabled">
                <button className="page-link">
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </OperatorDashboardLayout>
  );
}

export default PatientList;