import { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";

function PrescriptionModal() {

  const medicineOptions = [
    "Paracetamol",
    "Amoxicillin",
    "Azithromycin",
    "Ibuprofen",
    "Diclofenac",
    "Metformin",
    "Vitamin C",
    "Cetirizine",
    "Omeprazole",
    "Aspirin",
  ];

  const dosageOptions = [
    "125 mg",
    "250 mg",
    "500 mg",
    "650 mg",
    "1 g",
  ];

  const frequencyOptions = [
    "Once Daily",
    "Twice Daily",
    "Three Times Daily",
    "Every 6 Hours",
    "Before Meals",
    "After Meals",
    "SOS",
  ];

  const durationOptions = [
    "1 Day",
    "3 Days",
    "5 Days",
    "7 Days",
    "10 Days",
    "14 Days",
    "30 Days",
  ];

  const routeOptions = [
    "Oral",
    "IV",
    "IM",
    "Topical",
    "Eye Drops",
    "Ear Drops",
  ];

  const [medicine, setMedicine] = useState({
    medicineName: "",
    dosage: "",
    frequency: "",
    duration: "",
    route: "",
    instructions: "",
  });

  const [medicineList, setMedicineList] = useState([]);

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value,
    });
  };

  const addMedicine = () => {

    if (
      medicine.medicineName === "" ||
      medicine.dosage === "" ||
      medicine.frequency === "" ||
      medicine.duration === ""
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setMedicineList([...medicineList, medicine]);

    setMedicine({
      medicineName: "",
      dosage: "",
      frequency: "",
      duration: "",
      route: "",
      instructions: "",
    });

  };

  const removeMedicine = (index) => {

    const updated = medicineList.filter(
      (_, i) => i !== index
    );

    setMedicineList(updated);

  };

  return (

    <div
      className="modal fade"
      id="prescriptionModal"
      tabIndex="-1"
    >

      <div className="modal-dialog modal-xl modal-dialog-scrollable">

        <div className="modal-content">

          <div className="modal-header bg-success text-white">

            <h5 className="modal-title">
              💊 Prescription
            </h5>

            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
            ></button>

          </div>

          <div className="modal-body">

            <div className="row">

              {/* Medicine */}

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Medicine Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  list="medicineList"
                  name="medicineName"
                  value={medicine.medicineName}
                  onChange={handleChange}
                  placeholder="Search Medicine"
                />

                <datalist id="medicineList">

                  {medicineOptions.map((item) => (

                    <option
                      key={item}
                      value={item}
                    />

                  ))}

                </datalist>

              </div>

              {/* Dosage */}

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Dosage
                </label>

                <select
                  className="form-select"
                  name="dosage"
                  value={medicine.dosage}
                  onChange={handleChange}
                >

                  <option value="">
                    Select Dosage
                  </option>

                  {dosageOptions.map((dose) => (

                    <option
                      key={dose}
                      value={dose}
                    >
                      {dose}
                    </option>

                  ))}

                </select>

              </div>
                            {/* Frequency */}

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Frequency
                </label>

                <select
                  className="form-select"
                  name="frequency"
                  value={medicine.frequency}
                  onChange={handleChange}
                >
                  <option value="">Select Frequency</option>

                  {frequencyOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

              </div>

              {/* Duration */}

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Duration
                </label>

                <select
                  className="form-select"
                  name="duration"
                  value={medicine.duration}
                  onChange={handleChange}
                >
                  <option value="">Select Duration</option>

                  {durationOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

              </div>

              {/* Route */}

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Route
                </label>

                <select
                  className="form-select"
                  name="route"
                  value={medicine.route}
                  onChange={handleChange}
                >
                  <option value="">Select Route</option>

                  {routeOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

              </div>

              {/* Instructions */}

              <div className="col-md-6 mb-3">

                <label className="form-label fw-bold">
                  Instructions
                </label>

                <textarea
                  rows="2"
                  className="form-control"
                  name="instructions"
                  value={medicine.instructions}
                  onChange={handleChange}
                  placeholder="After Meals..."
                />

              </div>

            </div>

            <div className="text-end mb-4">

              <button
                type="button"
                className="btn btn-success"
                onClick={addMedicine}
              >
                <FaPlus className="me-2" />
                Add Medicine
              </button>

            </div>

            <div className="table-responsive">

              <table className="table table-bordered table-hover">

                <thead className="table-success">

                  <tr>

                    <th>Medicine</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th>Duration</th>
                    <th>Route</th>
                    <th>Instructions</th>
                    <th width="80">Action</th>

                  </tr>

                </thead>

                <tbody>

                  {medicineList.length === 0 ? (

                    <tr>

                      <td
                        colSpan="7"
                        className="text-center text-muted"
                      >
                        No medicines added.
                      </td>

                    </tr>

                  ) : (

                    medicineList.map((item, index) => (

                      <tr key={index}>

                        <td>{item.medicineName}</td>

                        <td>{item.dosage}</td>

                        <td>{item.frequency}</td>

                        <td>{item.duration}</td>

                        <td>{item.route}</td>

                        <td>{item.instructions}</td>

                        <td className="text-center">

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              removeMedicine(index)
                            }
                          >
                            <FaTrash />
                          </button>

                        </td>

                      </tr>

                    ))

                  )}

                </tbody>

              </table>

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
              className="btn btn-success"
              onClick={() => {
                alert("Prescription Saved Successfully!");
              }}
            >
              Save Prescription
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default PrescriptionModal;