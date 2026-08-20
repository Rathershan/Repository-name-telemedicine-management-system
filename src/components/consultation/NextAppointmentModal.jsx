import { useState } from "react";

function NextAppointmentModal() {
  const [appointment, setAppointment] = useState({
    date: "",
    time: "",
    type: "",
    priority: "",
    reason: "",
    notes: "",
  });

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (
      appointment.date === "" ||
      appointment.time === "" ||
      appointment.type === ""
    ) {
      alert("Please fill all required fields.");
      return;
    }

    console.log(appointment);
    alert("Next Appointment Saved Successfully!");
  };

  return (
    <div
      className="modal fade"
      id="nextAppointmentModal"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-lg">

        <div className="modal-content">

          <div className="modal-header bg-info text-white">

            <h5 className="modal-title">
              📅 Next Appointment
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

                <label className="form-label fw-bold">
                  Appointment Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  name="date"
                  value={appointment.date}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Appointment Time
                </label>

                <input
                  type="time"
                  className="form-control"
                  name="time"
                  value={appointment.time}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Appointment Type
                </label>

                <select
                  className="form-select"
                  name="type"
                  value={appointment.type}
                  onChange={handleChange}
                >
                  <option value="">Select Type</option>
                  <option>Video Consultation</option>
                  <option>Physical Visit</option>
                  <option>Follow-up</option>
                  <option>Review</option>
                </select>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Priority
                </label>

                <select
                  className="form-select"
                  name="priority"
                  value={appointment.priority}
                  onChange={handleChange}
                >
                  <option value="">Select Priority</option>
                  <option>Normal</option>
                  <option>Urgent</option>
                  <option>Emergency</option>
                </select>

              </div>

              <div className="col-12 mb-3">

                <label className="form-label fw-bold">
                  Reason
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="reason"
                  value={appointment.reason}
                  onChange={handleChange}
                  placeholder="Reason for next appointment"
                />

              </div>

              <div className="col-12 mb-3">

                <label className="form-label fw-bold">
                  Additional Notes
                </label>

                <textarea
                  rows="4"
                  className="form-control"
                  name="notes"
                  value={appointment.notes}
                  onChange={handleChange}
                  placeholder="Additional notes..."
                ></textarea>

              </div>

            </div>

          </div>

          <div className="modal-footer">

            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>

            <button
              type="button"
              className="btn btn-info text-white"
              onClick={handleSave}
            >
              Save Appointment
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default NextAppointmentModal;