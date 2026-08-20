import DoctorDashboardLayout from "../../components/layout/DoctorDashboardLayout";
import ConsultationNotesModal from "../../components/consultation/ConsultationNotesModal";
import PrescriptionModal from "../../components/consultation/PrescriptionModal";
import DoctorOrdersModal from "../../components/consultation/DoctorOrdersModal";
import NextAppointmentModal from "../../components/consultation/NextAppointmentModal";
import PatientInfoModal from "../../components/consultation/PatientInfoModal";
import MedicalHistoryModal from "../../components/consultation/MedicalHistoryModal";
import {
  FaMicrophone,
  FaVideo,
  FaPhoneSlash,
  FaComments,
  FaDesktop,
} from "react-icons/fa";

function ConsultationPage() {
  return (
    <DoctorDashboardLayout>
      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">
              Consultation Room
            </h2>

            <p className="text-muted">
              Live Telemedicine Consultation
            </p>
          </div>

          <span className="badge bg-danger fs-6">
            🔴 Live
          </span>
        </div>

        <div className="row">

          {/* Patient Video */}

          <div className="col-lg-6 mb-3">

            <div
              className="card shadow border-0"
              style={{ height: "350px" }}
            >

              <div className="card-body d-flex justify-content-center align-items-center">

                <div className="text-center">

                  <FaVideo
                    size={60}
                    className="text-secondary mb-3"
                  />

                  <h5>Patient Video</h5>

                </div>

              </div>

            </div>

          </div>

          {/* Doctor Video */}

          <div className="col-lg-6 mb-3">

            <div
              className="card shadow border-0"
              style={{ height: "350px" }}
            >

              <div className="card-body d-flex justify-content-center align-items-center">

                <div className="text-center">

                  <FaVideo
                    size={60}
                    className="text-primary mb-3"
                  />

                  <h5>Doctor Video</h5>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Video Controls */}

        <div className="card shadow border-0">

          <div className="card-body text-center">

            <button className="btn btn-outline-primary me-3">
              <FaMicrophone className="me-2" />
              Mute
            </button>

            <button className="btn btn-outline-success me-3">
              <FaVideo className="me-2" />
              Camera
            </button>

            

            <button className="btn btn-outline-info me-3">
              <FaComments className="me-2" />
              Chat
            </button>

            <button className="btn btn-danger">
              <FaPhoneSlash className="me-2" />
              End Call
            </button>

          </div>

        </div>

      </div>
      {/* Patient Information & Medical History */}

<div className="accordion mt-4" id="consultationAccordion">

  {/* Patient Information */}
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="btn btn-outline-primary w-100 text-start"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#patientInfoModal"
      >
        👤 Patient Information
      </button>
    </h2>

    <div
      id="patientInfo"
      className="accordion-collapse collapse"
      data-bs-parent="#consultationAccordion"
    >
      <div className="accordion-body">

        Patient Details will appear here...

      </div>
    </div>
  </div>

  {/* Medical History */}

  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="btn btn-outline-success w-100 text-start"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#medicalHistoryModal"
      >
        📋 Medical History
      </button>
    </h2>

    <div
      id="medicalHistory"
      className="accordion-collapse collapse"
      data-bs-parent="#consultationAccordion"
    >
      <div className="accordion-body">

        Medical History will appear here...

      </div>
    </div>
  </div>

  {/* Consultation Notes */}

  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="btn btn-outline-primary w-100 text-start"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#consultationNotesModal"
      >
        🩺 Consultation Notes
      </button>
    </h2>

    <div
      id="consultationNotes"
      className="accordion-collapse collapse"
      data-bs-parent="#consultationAccordion"
    >
      <div className="accordion-body">

        Consultation Notes...

      </div>
    </div>
  </div>

  {/* Prescription */}

  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="btn btn-outline-success w-100 text-start"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#prescriptionModal"
      >
        💊 Prescription
      </button>
    </h2>

    <div
      id="prescription"
      className="accordion-collapse collapse"
      data-bs-parent="#consultationAccordion"
    >
      <div className="accordion-body">

        Prescription Details...

      </div>
    </div>
  </div>

  {/* Doctor Orders */}

  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="btn btn-outline-warning w-100 text-start"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#doctorOrdersModal"
      >
        🧪 Doctor Orders
      </button>
    </h2>

    <div
      id="doctorOrders"
      className="accordion-collapse collapse"
      data-bs-parent="#consultationAccordion"
    >
      <div className="accordion-body">

        Doctor Orders...

      </div>
    </div>
  </div>

  {/* Next Appointment */}

  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="btn btn-outline-info w-100 text-start"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#nextAppointmentModal"
      >
        📅 Next Appointment
      </button>
    </h2>

    <div
      id="nextAppointment"
      className="accordion-collapse collapse"
      data-bs-parent="#consultationAccordion"
    >
      <div className="accordion-body">

        Next Appointment...

      </div>
    </div>
  </div>

</div>
     <PatientInfoModal />
     <MedicalHistoryModal />
     <ConsultationNotesModal />
     <PrescriptionModal />
     <DoctorOrdersModal />
     <NextAppointmentModal />


    </DoctorDashboardLayout>
  );
}

export default ConsultationPage;