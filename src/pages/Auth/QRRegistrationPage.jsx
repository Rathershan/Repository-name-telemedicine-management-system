import MainLayout from "../../components/layout/MainLayout";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { FaQrcode } from "react-icons/fa";

function QRRegistrationPage() {
  return (
    <MainLayout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">

            <Card>
              <div className="text-center">

                <FaQrcode
                  className="text-primary mb-3"
                  size={70}
                />

                <h2 className="fw-bold">
                  QR Registration
                </h2>

                <p className="text-muted">
                  Scan your hospital QR code or continue with manual registration.
                </p>

                <div
                  className="border rounded p-5 bg-light my-4"
                >
                  QR Scanner Area
                </div>

                <Button variant="primary" className="w-100">
                  Continue
                </Button>

              </div>
            </Card>

          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default QRRegistrationPage;