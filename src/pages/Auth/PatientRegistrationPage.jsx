import { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

function PatientRegistrationPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    nicNumber: "",
    dateOfBirth: "",
    gender: "",
    mobileNumber: "",
    address: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log(formData);
  };

  return (
    <MainLayout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <Card>
              <div className="text-center mb-4">
                <h2 className="fw-bold">Patient Registration</h2>

                <p className="text-muted">
                  Please enter your details to create your account.
                </p>
              </div>

              {/* Row 1 */}
              <div className="row">
                <div className="col-md-6">
                  <Input
                    label="Full Name"
                    name="fullName"
                    placeholder="Enter Full Name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-6">
                  <Input
                    label="NIC Number"
                    name="nicNumber"
                    placeholder="Enter NIC Number"
                    value={formData.nicNumber}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="row mt-3">
                <div className="col-md-6">
                  <Input
                    label="Date of Birth"
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Gender</label>

                  <select
                    className="form-select"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Row 3 */}
              <div className="row mt-3">
                <div className="col-md-6">
                  <Input
                    label="Mobile Number"
                    name="mobileNumber"
                    type="tel"
                    placeholder="Enter Mobile Number"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-6">
                  <Input
                    label="Address"
                    name="address"
                    placeholder="Enter Address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Terms */}
              <div className="form-check mt-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="terms"
                />

                <label
                  className="form-check-label"
                  htmlFor="terms"
                >
                  I confirm that the above information is correct.
                </label>
              </div>

              {/* Submit Button */}
              <div className="mt-4">
                <Button
                  variant="primary"
                  className="w-100"
                  onClick={handleSubmit}
                >
                  Submit Registration
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default PatientRegistrationPage;