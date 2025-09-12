import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/useAuth";

type PublicRouteProps = {
  children: React.ReactNode;
};

function AuthGuard({ children }: PublicRouteProps) {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export default AuthGuard;
