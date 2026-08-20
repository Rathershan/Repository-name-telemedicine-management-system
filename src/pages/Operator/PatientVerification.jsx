import OperatorDashboardLayout from "../../components/layout/OperatorDashboardLayout";
import { FaUserCircle, FaIdCard, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function PatientVerification() {
  return (
    <OperatorDashboardLayout>
      <h2 className="fw-bold mb-4">Patient Verification</h2>

      <div className="card shadow border-0">
        <div className="card-body">

          <div className="row">

            {/* Left Side */}
            <div className="col-md-4 text-center">

              <FaUserCircle
                size={120}
                className="text-primary mb-3"
              />

              <h4>Rathershan</h4>

              <span className="badge bg-warning">
                Pending Verification
              </span>

            </div>

            {/* Right Side */}
            <div className="col-md-8">

              <table className="table">

                <tbody>

                  <tr>
                    <th>Patient ID</th>
                    <td>P001</td>
                  </tr>

                  <tr>
                    <th>
                      <FaIdCard className="me-2" />
                      NIC
                    </th>
                    <td>199912345V</td>
                  </tr>

                  <tr>
                    <th>Date of Birth</th>
                    <td>06-11-1999</td>
                  </tr>

                  <tr>
                    <th>Gender</th>
                    <td>Male</td>
                  </tr>

                  <tr>
                    <th>
                      <FaPhone className="me-2" />
                      Mobile
                    </th>
                    <td>0771234567</td>
                  </tr>

                  <tr>
                    <th>
                      <FaMapMarkerAlt className="me-2" />
                      Address
                    </th>
                    <td>Batticaloa</td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

          <hr />

          

          <div className="d-flex gap-3">

            <button className="btn btn-success">
              Approve Patient
            </button>

            <button className="btn btn-danger">
              Reject Patient
            </button>

          </div>

        </div>
      </div>

    </OperatorDashboardLayout>
  );
}

export default PatientVerification;