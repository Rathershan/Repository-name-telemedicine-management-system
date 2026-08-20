import MainLayout from "../../components/layout/MainLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

function RegistrationSuccessPage() {
  return (
    <MainLayout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <Card>
              <div className="text-center">

                <FaCheckCircle
                  className="text-success mb-3"
                  size={80}
                />

                <h2 className="fw-bold">
                  Registration Successful
                </h2>

                <p className="text-muted">
                  Your registration has been submitted successfully.
                </p>

                <p>
                  Your account will be verified by the operator.
                  Username and password will be provided after verification.
                </p>

                

              </div>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default RegistrationSuccessPage;