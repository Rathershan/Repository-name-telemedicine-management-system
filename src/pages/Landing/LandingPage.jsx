import MainLayout from "../../components/layout/MainLayout";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import {
  FaUserMd,
  FaVideo,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";


function LandingPage() {
  return (
    <MainLayout>
      <section className="container py-5">
        <div className="row align-items-center">
          
          {/* Left Side */}
          <div className="col-lg-6">
            <span className="badge bg-success mb-3">
              Trusted Telemedicine Platform
            </span>

            <h1 className="display-4 fw-bold mb-3">
              Healthcare at Your Fingertips
            </h1>

            <p className="lead text-secondary">
              Book appointments, consult certified doctors online,
              access medical records, and receive healthcare
              services from anywhere.
            </p>

            <div className="mt-4">
              <Button className="me-3">
                Book Appointment
              </Button>

              <Button variant="outline-primary">
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500"
              alt="Doctor"
              className="img-fluid rounded"
             />
          </div>

        </div>
      </section>
      <section className="container py-5">

  <div className="text-center mb-5">
    <h2 className="fw-bold">Why Choose Us</h2>

    <p className="text-muted">
      We provide secure, fast, and reliable healthcare services.
    </p>
  </div>

  <div className="row g-4">

    <div className="col-md-6 col-lg-3">
      <Card className="text-center h-100">
        <FaUserMd className="fs-1 text-primary mb-3" />
        <h5>Certified Doctors</h5>
        <p className="text-muted">
          Consult experienced medical professionals.
        </p>
      </Card>
    </div>

    <div className="col-md-6 col-lg-3">
      <Card className="text-center h-100">
        <FaVideo className="fs-1 text-success mb-3" />
        <h5>Online Consultation</h5>
        <p className="text-muted">
          Meet doctors securely through video consultation.
        </p>
      </Card>
    </div>

    <div className="col-md-6 col-lg-3">
      <Card className="text-center h-100">
        <FaShieldAlt className="fs-1 text-danger mb-3" />
        <h5>Secure Records</h5>
        <p className="text-muted">
          Your medical information is protected.
        </p>
      </Card>
    </div>

    <div className="col-md-6 col-lg-3">
      <Card className="text-center h-100">
        <FaHeadset className="fs-1 text-warning mb-3" />
        <h5>24/7 Support</h5>
        <p className="text-muted">
          Our support team is available anytime.
        </p>
      </Card>
    </div>

  </div>

</section>
    </MainLayout>
  );
}

export default LandingPage;