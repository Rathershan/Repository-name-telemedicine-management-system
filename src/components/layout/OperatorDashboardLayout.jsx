import OperatorSidebar from "./OperatorSidebar";
import OperatorHeader from "./OperatorHeader";

function OperatorDashboardLayout({ children }) {
  return (
    <div className="d-flex">
      <OperatorSidebar />

      <div className="flex-grow-1">
        <OperatorHeader />

        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export default OperatorDashboardLayout;