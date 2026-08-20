import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/Landing/LandingPage";
import LoginPage from "../pages/Auth/LoginPage";
import QRRegistrationPage from "../pages/Auth/QRRegistrationPage";
import PatientRegistrationPage from "../pages/Auth/PatientRegistrationPage";
import RegistrationSuccessPage from "../pages/Auth/RegistrationSuccessPage";
import PendingVerificationPage from "../pages/Auth/PendingVerificationPage";
import OperatorDashboard from "../pages/Operator/OperatorDashboard";
import PatientList from "../pages/Operator/PatientList";
import PatientDetails from "../pages/Operator/PatientDetails";
import PendingRequests from "../pages/Operator/PendingRequests";
import PatientVerification from "../pages/Operator/PatientVerification";
import AppointmentManagement from "../pages/Operator/AppointmentManagement";
import PatientDashboard from "../pages/Patient/PatientDashboard";
import MyAppointments from "../pages/Patient/MyAppointments";
import MedicalRecords from "../pages/Patient/MedicalRecords";
import Prescriptions from "../pages/Patient/Prescriptions";
import DoctorDashboard from "../pages/Doctor/DoctorDashboard";
import DoctorAvailability from "../pages/Doctor/DoctorAvailability";
import TodayAppointments from "../pages/Doctor/TodayAppointments";
import ConsultationPage from "../pages/Doctor/ConsultationPage";
import PatientConsultationRoom from "../pages/patient/PatientConsultationRoom";
import AppointmentScheduler from "../pages/operator/AppointmentScheduler";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/qr-registration" element={<QRRegistrationPage />} />
        <Route path="/patient-registration" element={<PatientRegistrationPage />} />
        <Route path="/registration-success" element={<RegistrationSuccessPage />} />
        <Route path="/pending-verification" element={<PendingVerificationPage />} />
        <Route path="/operator-dashboard" element={<OperatorDashboard />} />
        <Route path="/patients" element={<PatientList />} />
        <Route path="/patients/:id" element={<PatientDetails />} />
        <Route path="/pending-requests" element={<PendingRequests />} />
        <Route path="/patient-verification/:id" element={<PatientVerification />} />
        <Route path="/appointments" element={<AppointmentManagement />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/medical-records" element={<MedicalRecords />} />
        <Route path="/prescriptions" element={<Prescriptions />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor-availability" element={<DoctorAvailability />} />
        <Route path="/today-appointments" element={<TodayAppointments />} />
        <Route path="/consultation" element={<ConsultationPage />} />
        <Route path="/patient-consultation" element={<PatientConsultationRoom />} />
        <Route path="/appointment-scheduler" element={<AppointmentScheduler />} />
    </Routes>
  );
}

export default AppRoutes;