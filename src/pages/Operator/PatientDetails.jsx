import OperatorDashboardLayout from "../../components/layout/OperatorDashboardLayout";
import { FaUserCircle, FaPhone, FaIdCard, FaMapMarkerAlt } from "react-icons/fa";

function PatientDetails() {
  return (
    <OperatorDashboardLayout>
      <h2 className="fw-bold mb-4">Patient Details</h2>

      <div className="card shadow border-0">
        <div className="card-body">

          <div className="row">

            <div className="col-md-3 text-center">
              <FaUserCircle
                size={130}
                className="text-primary"
              />

              <h4 className="mt-3">
                Rathershan
              </h4>

              <span className="badge bg-success">
                Active
              </span>
            </div>

            <div className="col-md-9">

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

        </div>
      </div>
    </OperatorDashboardLayout>
  );
}

export default PatientDetails;