import { useState } from "react";

function DoctorOrdersModal() {
  const [orders, setOrders] = useState({
    bloodTest: false,
    urineTest: false,
    xray: false,
    ecg: false,
    mri: false,
    ctScan: false,
    ultrasound: false,
    priority: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setOrders({
      ...orders,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Doctor Orders Saved Successfully!");
    console.log(orders);
  };

  return (
    <div
      className="modal fade"
      id="doctorOrdersModal"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-lg modal-dialog-scrollable">

        <div className="modal-content">

          <div className="modal-header bg-warning">

            <h5 className="modal-title">
              🧪 Doctor Orders
            </h5>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>

          </div>

          <div className="modal-body">

            <div className="row">

              <div className="col-md-6">

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="bloodTest"
                    checked={orders.bloodTest}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">
                    Blood Test
                  </label>
                </div>

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="urineTest"
                    checked={orders.urineTest}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">
                    Urine Test
                  </label>
                </div>

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="xray"
                    checked={orders.xray}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">
                    X-Ray
                  </label>
                </div>

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="ecg"
                    checked={orders.ecg}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">
                    ECG
                  </label>
                </div>

              </div>

              <div className="col-md-6">

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="mri"
                    checked={orders.mri}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">
                    MRI Scan
                  </label>
                </div>

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="ctScan"
                    checked={orders.ctScan}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">
                    CT Scan
                  </label>
                </div>

                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="ultrasound"
                    checked={orders.ultrasound}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">
                    Ultrasound
                  </label>
                </div>

              </div>

            </div>

            <hr />

            <div className="mb-3">

              <label className="form-label fw-bold">
                Priority
              </label>

              <select
                className="form-select"
                name="priority"
                value={orders.priority}
                onChange={handleChange}
              >
                <option value="">Select Priority</option>
                <option>Routine</option>
                <option>Urgent</option>
                <option>Emergency</option>
              </select>

            </div>

            <div className="mb-3">

              <label className="form-label fw-bold">
                Additional Instructions
              </label>

              <textarea
                rows="4"
                className="form-control"
                name="notes"
                value={orders.notes}
                onChange={handleChange}
                placeholder="Enter additional instructions..."
              />

            </div>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>

            <button
              className="btn btn-warning"
              onClick={handleSave}
            >
              Save Orders
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default DoctorOrdersModal;