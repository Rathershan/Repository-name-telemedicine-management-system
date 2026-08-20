import PatientSidebar from "./PatientSidebar";
import PatientHeader from "./PatientHeader";


function PatientDashboardLayout({ children }) {
  return (
    <div className="d-flex">

      {/* Sidebar */}
      <PatientSidebar />

      {/* Main Content */}
      <div className="flex-grow-1">

        <PatientHeader />

        <div className="p-4">
          {children}
        </div>

      </div>

    </div>
  );
}

export default PatientDashboardLayout;