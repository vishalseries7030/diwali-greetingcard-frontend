import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

function PrivateRoute({ children }) {
  // Check both cookie and localStorage for token
  const cookieToken = Cookies.get("token");
  const localToken = localStorage.getItem("token");
  const token = cookieToken || localToken;
  
  console.log(">>token", token);
  const isAuthenticated = !!token;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;
