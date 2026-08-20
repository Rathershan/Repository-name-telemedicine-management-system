import MainLayout from "../../components/layout/MainLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

function PendingVerificationPage() {
  return (
    <MainLayout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <Card>
              <div className="text-center">

                <FaClock
                  className="text-warning mb-3"
                  size={80}
                />

                <h2 className="fw-bold">
                  Verification Pending
                </h2>

                <p className="text-muted">
                  Your registration has been received successfully.
                </p>

                <p>
                  Our operator will verify your information.
                  Your username and password will be issued after approval.
                </p>

                <Link to="/">
                  <Button variant="primary">
                    Back to Home
                  </Button>
                </Link>

              </div>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default PendingVerificationPage;