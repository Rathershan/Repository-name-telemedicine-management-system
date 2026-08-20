import DoctorSidebar from "./DoctorSidebar";
import DoctorHeader from "./DoctorHeader";

function DoctorDashboardLayout({ children }) {
  return (
    <div className="d-flex">
      <DoctorSidebar />

      <div className="flex-grow-1">
        <DoctorHeader />

        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboardLayout;