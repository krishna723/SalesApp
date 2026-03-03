
import { useSelector } from "react-redux";
import { Navigate,Outlet} from "react-router-dom";

function ProtectedRoute({ children }) {
   const { status, loading } = useSelector((state) => state.auth);

  if (loading) return <div>Loading...</div>;

  if (!status) return <Navigate to="/" />;

  return children ? children : <Outlet />;
}

export default ProtectedRoute; // ✅ add this