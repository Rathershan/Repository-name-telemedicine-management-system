import { useState } from "react";

function ConsultationNotesModal() {
  const [formData, setFormData] = useState({
    symptoms: "",
    diagnosis: "",
    notes: "",
    bloodPressure: "",
    temperature: "",
    pulseRate: "",
    weight: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <div
        className="modal fade"
        id="consultationNotesModal"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-lg modal-dialog-scrollable">

          <div className="modal-content">

            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">
                🩺 Consultation Notes
              </h5>

              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <div className="mb-3">
                <label className="form-label fw-bold">
                  Symptoms
                </label>

                <textarea
                  className="form-control"
                  rows="3"
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">
                  Diagnosis
                </label>

                <textarea
                  className="form-control"
                  rows="3"
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold">
                  Clinical Notes
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>

              <hr />

              <h5 className="mb-3">
                Vital Signs
              </h5>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Blood Pressure
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="120/80"
                    name="bloodPressure"
                    value={formData.bloodPressure}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Temperature
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="37°C"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Pulse Rate
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="72 bpm"
                    name="pulseRate"
                    value={formData.pulseRate}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Weight
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="70 kg"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                  />
                </div>

              </div>

            </div>

            <div className="modal-footer">

              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button className="btn btn-primary">
                Save Notes
              </button>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default ConsultationNotesModal;