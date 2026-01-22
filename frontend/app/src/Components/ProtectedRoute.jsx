import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "./UserContext";

const ProtectedRoute = ({ children }) => {
  const { user, ready } = useContext(UserContext);

  // 1. Still loading user info
  if (!ready) return <>Loading...</>;

  // 2. Not logged in
  if (!user) return <Navigate to="/login" replace />;

  // 3. Logged in, allow access
  return children;
};

export default ProtectedRoute;