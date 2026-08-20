import { useState } from "react";

function MedicalHistoryModal() {
  const [history] = useState({
    diseases: [
      "Diabetes Mellitus",
      "Hypertension",
    ],

    allergies: [
      "Penicillin",
      "Sea Food",
    ],

    surgeries: [
      "Appendix Surgery - 2022",
    ],

    medications: [
      "Metformin 500mg",
      "Amlodipine 5mg",
    ],

    consultations: [
      {
        date: "12-06-2026",
        doctor: "Dr. Silva",
        diagnosis: "Diabetes Review",
      },
      {
        date: "20-07-2026",
        doctor: "Dr. Fernando",
        diagnosis: "High Blood Pressure",
      },
    ],

    reports: [
      "Blood Sugar Report",
      "ECG Report",
      "Chest X-Ray",
    ],
  });

  return (
    <div
      className="modal fade"
      id="medicalHistoryModal"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-xl modal-dialog-scrollable">

        <div className="modal-content">

          <div className="modal-header bg-success text-white">

            <h5 className="modal-title">
              📋 Medical History
            </h5>

            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
            ></button>

          </div>

          <div className="modal-body">

            <div className="row">

              {/* Diseases */}

              <div className="col-md-6 mb-4">

                <div className="card shadow-sm">

                  <div className="card-header bg-danger text-white">
                    Previous Diseases
                  </div>

                  <div className="card-body">

                    <ul className="mb-0">

                      {history.diseases.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}

                    </ul>

                  </div>

                </div>

              </div>

              {/* Allergies */}

              <div className="col-md-6 mb-4">

                <div className="card shadow-sm">

                  <div className="card-header bg-warning">
                    Allergies
                  </div>

                  <div className="card-body">

                    <ul className="mb-0">

                      {history.allergies.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}

                    </ul>

                  </div>

                </div>

              </div>

              {/* Surgeries */}

              <div className="col-md-6 mb-4">

                <div className="card shadow-sm">

                  <div className="card-header bg-info text-white">
                    Previous Surgeries
                  </div>

                  <div className="card-body">

                    <ul className="mb-0">

                      {history.surgeries.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}

                    </ul>

                  </div>

                </div>

              </div>

              {/* Current Medication */}

              <div className="col-md-6 mb-4">

                <div className="card shadow-sm">

                  <div className="card-header bg-primary text-white">
                    Current Medications
                  </div>

                  <div className="card-body">

                    <ul className="mb-0">

                      {history.medications.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}

                    </ul>

                  </div>

                </div>

              </div>

            </div>

            <hr />

            <h5 className="mb-3">
              Previous Consultations
            </h5>

            <div className="table-responsive">

              <table className="table table-bordered table-hover">

                <thead className="table-success">

                  <tr>

                    <th>Date</th>
                    <th>Doctor</th>
                    <th>Diagnosis</th>

                  </tr>

                </thead>

                <tbody>

                  {history.consultations.map((item, index) => (

                    <tr key={index}>

                      <td>{item.date}</td>

                      <td>{item.doctor}</td>

                      <td>{item.diagnosis}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            <hr />

            <h5 className="mb-3">
              Medical Reports
            </h5>

            <ul className="list-group">

              {history.reports.map((item, index) => (

                <li
                  key={index}
                  className="list-group-item"
                >
                  📄 {item}
                </li>

              ))}

            </ul>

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

export default MedicalHistoryModal;