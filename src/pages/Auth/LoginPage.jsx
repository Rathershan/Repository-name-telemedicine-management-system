import { FaUser, FaLock } from "react-icons/fa";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

function LoginPage() {
  return (
    <div className="container">
      <div
        className="row justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="col-md-5">
          <div className="card shadow-lg border-0">
            <div className="card-body p-5">
              <h2 className="text-center mb-4">
                Telemedicine Login
              </h2>

              <Input
                label="Username"
                placeholder="Enter Username"
                icon={<FaUser />}
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter Password"
                icon={<FaLock />}
              />

              <Button className="w-100">
                Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;