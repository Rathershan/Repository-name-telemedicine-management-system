import { useState } from "react";
import DoctorDashboardLayout from "../../components/layout/DoctorDashboardLayout";
import Button from "../../components/ui/Button";

function DoctorAvailability() {
  const timeSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
  ];

  const [availability, setAvailability] = useState({
    date: "",
    maxPatients: "",
    selectedSlots: [],
  });

  const handleChange = (e) => {
    setAvailability({
      ...availability,
      [e.target.name]: e.target.value,
    });
  };

  const toggleSlot = (slot) => {
    if (availability.selectedSlots.includes(slot)) {
      setAvailability({
        ...availability,
        selectedSlots: availability.selectedSlots.filter(
          (item) => item !== slot
        ),
      });
    } else {
      setAvailability({
        ...availability,
        selectedSlots: [...availability.selectedSlots, slot],
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(availability);

    alert("Availability Saved Successfully!");
  };

  return (
    <DoctorDashboardLayout>
      <div className="container-fluid">

        <div className="mb-4">
          <h2 className="fw-bold">Doctor Availability</h2>
          <p className="text-muted">
            Set your available date, maximum patients and available time slots.
          </p>
        </div>

        <div className="card shadow border-0">

          <div className="card-body">

            <form onSubmit={handleSubmit}>

              {/* Date */}

              <div className="mb-4">

                <label className="form-label fw-bold">
                  Available Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  name="date"
                  value={availability.date}
                  onChange={handleChange}
                />

              </div>

              {/* Maximum Patients */}

              <div className="mb-4">

                <label className="form-label fw-bold">
                  Maximum Patients Per Day
                </label>

                <input
                  type="number"
                  className="form-control"
                  name="maxPatients"
                  placeholder="Enter Maximum Patients"
                  value={availability.maxPatients}
                  onChange={handleChange}
                  min="1"
                />

              </div>

              {/* Time Slots */}

              <div className="mb-4">

                <label className="form-label fw-bold">
                  Available Time Slots
                </label>

                <div className="row">

                  {timeSlots.map((slot) => (
                    <div
                      className="col-lg-3 col-md-4 col-6 mb-3"
                      key={slot}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSlot(slot)}
                        className={`btn w-100 ${
                          availability.selectedSlots.includes(slot)
                            ? "btn-primary"
                            : "btn-outline-primary"
                        }`}
                      >
                        {slot}
                      </button>
                    </div>
                  ))}

                </div>

              </div>

              {/* Save Button */}

              <Button
                variant="primary"
                className="w-100"
              >
                Save Availability
              </Button>

            </form>

          </div>

        </div>

      </div>
    </DoctorDashboardLayout>
  );
}

export default DoctorAvailability;