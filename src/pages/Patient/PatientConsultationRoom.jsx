import { useState } from "react";
import {
  FaVideo,
  FaVideoSlash,
  FaMicrophone,
  FaMicrophoneSlash,
  FaPhoneSlash,
  FaComments,
} from "react-icons/fa";

function PatientConsultationRoom() {
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);

  return (
    <div className="container-fluid py-4">

      <div className="row">

        {/* Video Area */}

        <div className="col-lg-8">

          <div
            className="card shadow"
            style={{ height: "650px" }}
          >

            <div className="card-header bg-primary text-white d-flex justify-content-between">

              <h5 className="mb-0">
                🎥 Video Consultation
              </h5>

              <span className="badge bg-success">
                Waiting for Doctor...
              </span>

            </div>

            <div className="card-body bg-dark text-white d-flex flex-column justify-content-center align-items-center">

              <FaVideo size={90} />

              <h3 className="mt-3">
                Camera Preview
              </h3>

              <p className="text-center">
                Doctor will join shortly...
              </p>

            </div>

            <div className="card-footer text-center">

              <button
                className={`btn me-3 ${
                  cameraOn
                    ? "btn-success"
                    : "btn-danger"
                }`}
                onClick={() =>
                  setCameraOn(!cameraOn)
                }
              >
                {cameraOn ? (
                  <FaVideo />
                ) : (
                  <FaVideoSlash />
                )}

                {" "}

                {cameraOn
                  ? "Camera ON"
                  : "Camera OFF"}

              </button>

              <button
                className={`btn me-3 ${
                  micOn
                    ? "btn-success"
                    : "btn-danger"
                }`}
                onClick={() =>
                  setMicOn(!micOn)
                }
              >
                {micOn ? (
                  <FaMicrophone />
                ) : (
                  <FaMicrophoneSlash />
                )}

                {" "}

                {micOn
                  ? "Mic ON"
                  : "Mic OFF"}

              </button>

              <button className="btn btn-danger">

                <FaPhoneSlash />

                {" "}

                Leave Consultation

              </button>

            </div>

          </div>

        </div>

        {/* Right Panel */}

        <div className="col-lg-4">

          <div className="card shadow mb-3">

            <div className="card-header bg-success text-white">

              Doctor Information

            </div>

            <div className="card-body">

              <h5>Dr. Silva</h5>

              <p>
                General Physician
              </p>

              <p>
                Appointment : 10:30 AM
              </p>

              <p>
                Status :
                <span className="text-success fw-bold">
                  Waiting
                </span>
              </p>

            </div>

          </div>
                    <div className="card shadow mb-3">

            <div className="card-header bg-info text-white">
              Patient Information
            </div>

            <div className="card-body">

              <p><strong>Name :</strong> John David</p>

              <p><strong>Patient ID :</strong> P001</p>

              <p><strong>Age :</strong> 32</p>

              <p><strong>Gender :</strong> Male</p>

              <p><strong>Blood Group :</strong> O+</p>

            </div>

          </div>

          <div className="card shadow mb-3">

            <div className="card-header bg-warning">
              Consultation Status
            </div>

            <div className="card-body">

              <div className="alert alert-warning mb-2">
                ⏳ Waiting for Doctor...
              </div>

              <div className="progress">

                <div
                  className="progress-bar progress-bar-striped progress-bar-animated"
                  style={{ width: "50%" }}
                >
                  Connecting...
                </div>

              </div>

            </div>

          </div>

          <div className="card shadow">

            <div className="card-header bg-secondary text-white">

              <FaComments className="me-2" />

              Chat

            </div>

            <div
              className="card-body"
              style={{
                height: "180px",
                overflowY: "auto",
              }}
            >

              <div className="mb-2">

                <strong>System :</strong>

                <br />

                Welcome to Telemedicine Consultation.

              </div>

              <div className="mb-2">

                <strong>Doctor :</strong>

                <br />

                Please wait, I will join shortly.

              </div>

            </div>

            <div className="card-footer">

              <div className="input-group">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Type message..."
                />

                <button className="btn btn-primary">
                  Send
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default PatientConsultationRoom;