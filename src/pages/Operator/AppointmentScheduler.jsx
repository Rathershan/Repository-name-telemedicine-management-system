import { useState } from "react";
import OperatorDashboardLayout from "../../components/layout/OperatorDashboardLayout";

function AppointmentScheduler() {

  const doctorAvailability = {

    "Dr. Silva": {
      department: "General Medicine",
      dates: {
        "2026-08-10": [
          "09:00 AM",
          "09:30 AM",
          "10:30 AM",
          "11:30 AM",
        ],
        "2026-08-11": [
          "09:00 AM",
          "10:00 AM",
          "11:00 AM",
        ],
      },
    },

    "Dr. Fernando": {
      department: "Cardiology",
      dates: {
        "2026-08-12": [
          "02:00 PM",
          "02:30 PM",
          "03:00 PM",
        ],
      },
    },

    "Dr. Perera": {
      department: "ENT",
      dates: {
        "2026-08-13": [
          "09:00 AM",
          "09:30 AM",
          "10:00 AM",
        ],
      },
    },

  };

  const [appointment, setAppointment] = useState({
    patient: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
    type: "",
    priority: "",
    payment: "",
    notes: "",
  });

  const handleDoctor = (e) => {

    const doctor = e.target.value;

    setAppointment({
      ...appointment,
      doctor,
      department:
        doctorAvailability[doctor]?.department || "",
      date: "",
      time: "",
    });

  };

  const handleDate = (e) => {

    setAppointment({
      ...appointment,
      date: e.target.value,
      time: "",
    });

  };

  const handleChange = (e) => {

    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });

  };

  const handleBook = () => {

    alert(
      `Appointment Booked

Patient : ${appointment.patient}

Doctor : ${appointment.doctor}

Date : ${appointment.date}

Time : ${appointment.time}`
    );

  };

  const availableDates =
    appointment.doctor
      ? Object.keys(
          doctorAvailability[
            appointment.doctor
          ].dates
        )
      : [];

  const availableSlots =
    appointment.doctor &&
    appointment.date
      ? doctorAvailability[
          appointment.doctor
        ].dates[appointment.date] || []
      : [];

  return (

    <OperatorDashboardLayout>

      <div className="container-fluid">

        <h2 className="fw-bold mb-4">

          Appointment Scheduler

        </h2>

        <div className="card shadow">

          <div className="card-body">

            <div className="row">

              <div className="col-md-6 mb-3">

                <label>
                  Patient Name
                </label>

                <input
                  className="form-control"
                  name="patient"
                  value={appointment.patient}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label>
                  Doctor
                </label>

                <select
                  className="form-select"
                  value={appointment.doctor}
                  onChange={handleDoctor}
                >

                  <option value="">
                    Select Doctor
                  </option>

                  {Object.keys(
                    doctorAvailability
                  ).map((doctor) => (

                    <option
                      key={doctor}
                    >
                      {doctor}
                    </option>

                  ))}

                </select>

              </div>
                            <div className="col-md-6 mb-3">

                <label className="form-label">
                  Department
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={appointment.department}
                  readOnly
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Available Date
                </label>

                <select
                  className="form-select"
                  value={appointment.date}
                  onChange={handleDate}
                >

                  <option value="">
                    Select Date
                  </option>

                  {availableDates.map((date) => (

                    <option
                      key={date}
                      value={date}
                    >
                      {date}
                    </option>

                  ))}

                </select>

              </div>

              <div className="col-md-12 mb-4">

                <label className="form-label fw-bold">
                  Available Time Slots
                </label>

                <div className="d-flex flex-wrap gap-2">

                  {availableSlots.length === 0 ? (

                    <div className="alert alert-warning w-100 mb-0">
                      Select Doctor & Date
                    </div>

                  ) : (

                    availableSlots.map((slot) => (

                      <button
                        key={slot}
                        type="button"
                        className={`btn ${
                          appointment.time === slot
                            ? "btn-primary"
                            : "btn-outline-success"
                        }`}
                        onClick={() =>
                          setAppointment({
                            ...appointment,
                            time: slot,
                          })
                        }
                      >
                        {slot}
                      </button>

                    ))

                  )}

                </div>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Consultation Type
                </label>

                <select
                  className="form-select"
                  name="type"
                  value={appointment.type}
                  onChange={handleChange}
                >
                  <option value="">
                    Select
                  </option>

                  <option>
                    Video Consultation
                  </option>

                  <option>
                    Physical Consultation
                  </option>

                </select>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Priority
                </label>

                <select
                  className="form-select"
                  name="priority"
                  value={appointment.priority}
                  onChange={handleChange}
                >
                  <option value="">
                    Select
                  </option>

                  <option>
                    Normal
                  </option>

                  <option>
                    Urgent
                  </option>

                </select>

              </div>
                            <div className="col-md-6 mb-3">

                <label className="form-label">
                  Payment Status
                </label>

                <select
                  className="form-select"
                  name="payment"
                  value={appointment.payment}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option>Paid</option>
                  <option>Pending</option>
                </select>

              </div>

              <div className="col-md-12 mb-3">

                <label className="form-label">
                  Operator Notes
                </label>

                <textarea
                  className="form-control"
                  rows="3"
                  name="notes"
                  value={appointment.notes}
                  onChange={handleChange}
                  placeholder="Additional Notes..."
                ></textarea>

              </div>

            </div>

            <hr />

            <div className="card border-primary mb-4">

              <div className="card-header bg-primary text-white">
                Appointment Summary
              </div>

              <div className="card-body">

                <div className="row">

                  <div className="col-md-6">
                    <p><strong>Patient :</strong> {appointment.patient || "-"}</p>
                    <p><strong>Doctor :</strong> {appointment.doctor || "-"}</p>
                    <p><strong>Department :</strong> {appointment.department || "-"}</p>
                  </div>

                  <div className="col-md-6">
                    <p><strong>Date :</strong> {appointment.date || "-"}</p>
                    <p><strong>Time :</strong> {appointment.time || "-"}</p>
                    <p><strong>Type :</strong> {appointment.type || "-"}</p>
                  </div>

                </div>

              </div>

            </div>

            <div className="text-end">

              <button
                className="btn btn-secondary me-2"
                onClick={() =>
                  setAppointment({
                    patient: "",
                    doctor: "",
                    department: "",
                    date: "",
                    time: "",
                    type: "",
                    priority: "",
                    payment: "",
                    notes: "",
                  })
                }
              >
                Reset
              </button>

              <button
                className="btn btn-success"
                onClick={handleBook}
              >
                Book Appointment
              </button>

            </div>

          </div>

        </div>

      </div>

    </OperatorDashboardLayout>

  );
}

export default AppointmentScheduler;