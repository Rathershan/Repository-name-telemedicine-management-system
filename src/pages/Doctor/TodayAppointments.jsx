import DoctorDashboardLayout from "../../components/layout/DoctorDashboardLayout";
import { FaSearch, FaPlay, FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

function TodayAppointments() {
  return (
    <DoctorDashboardLayout>
      <div className="container-fluid">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">Today's Appointments</h2>
            <p className="text-muted">
              View and manage today's patient appointments.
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
                placeholder="Search patient..."
              />
            </div>

          </div>
        </div>

        {/* Appointment Table */}
        <div className="card shadow border-0">

          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0">

              <thead className="table-primary">
                <tr>
                  <th>Time</th>
                  <th>Patient ID</th>
                  <th>Patient Name</th>
                  <th>Age</th>
                  <th>Status</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>09:00 AM</td>
                  <td>P001</td>
                  <td>John David</td>
                  <td>35</td>

                  <td>
                    <span className="badge bg-warning">
                      Waiting
                    </span>
                  </td>

                  <td className="text-center">

                    <Link
                      to="/consultation"
                      className="btn btn-success btn-sm me-2"
                    >
                      <FaPlay className="me-1" />
                      Start
                    </Link>

                    

                  </td>

                </tr>

                <tr>
                  <td>10:00 AM</td>
                  <td>P002</td>
                  <td>Anne Perera</td>
                  <td>42</td>

                  <td>
                    <span className="badge bg-success">
                      Confirmed
                    </span>
                  </td>

                  <td className="text-center">

                    <Link
                      to="/consultation"
                      className="btn btn-success btn-sm me-2"
                    >
                      <FaPlay className="me-1" />
                      Start
                    </Link>

                    

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </DoctorDashboardLayout>
  );
}

export default TodayAppointments;