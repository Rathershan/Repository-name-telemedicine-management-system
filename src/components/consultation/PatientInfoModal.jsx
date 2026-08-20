import { useState } from "react";

function PatientInfoModal() {
  const [patient] = useState({
    patientId: "P001",
    firstName: "John",
    lastName: "David",
    gender: "Male",
    dob: "1995-05-10",
    age: "31",
    bloodGroup: "O+",
    nic: "991234567V",
    phone: "0771234567",
    email: "john@gmail.com",
    address: "Colombo, Sri Lanka",
    emergencyContact: "0779876543",
  });

  return (
    <div
      className="modal fade"
      id="patientInfoModal"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-lg modal-dialog-scrollable">

        <div className="modal-content">

          <div className="modal-header bg-primary text-white">

            <h5 className="modal-title">
              👤 Patient Information
            </h5>

            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
            ></button>

          </div>

          <div className="modal-body">

            <div className="row">

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Patient ID</label>
                <input
                  className="form-control"
                  value={patient.patientId}
                  readOnly
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Full Name</label>
                <input
                  className="form-control"
                  value={`${patient.firstName} ${patient.lastName}`}
                  readOnly
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Gender</label>
                <input
                  className="form-control"
                  value={patient.gender}
                  readOnly
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Age</label>
                <input
                  className="form-control"
                  value={patient.age}
                  readOnly
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Date of Birth</label>
                <input
                  className="form-control"
                  value={patient.dob}
                  readOnly
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Blood Group</label>
                <input
                  className="form-control"
                  value={patient.bloodGroup}
                  readOnly
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="fw-bold">NIC</label>
                <input
                  className="form-control"
                  value={patient.nic}
                  readOnly
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Phone</label>
                <input
                  className="form-control"
                  value={patient.phone}
                  readOnly
                />
              </div>

              

              <div className="col-md-6 mb-3">
                <label className="fw-bold">Emergency Contact</label>
                <input
                  className="form-control"
                  value={patient.emergencyContact}
                  readOnly
                />
              </div>

              <div className="col-12 mb-3">
                <label className="fw-bold">Address</label>
                <textarea
                  rows="3"
                  className="form-control"
                  value={patient.address}
                  readOnly
                ></textarea>
              </div>

            </div>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default PatientInfoModal;