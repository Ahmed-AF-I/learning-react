import { useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { Outlet, useLocation } from "react-router";

const ProtectedRoute = () => {

  const { isLoading, isAuthenticated, activeNavigator, error, signinRedirect } = useAuth();

  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !activeNavigator && !error) {
      signinRedirect({ state: { returnTo: location.pathname + location.search } });
    }
  }, [isLoading, isAuthenticated, activeNavigator, error, signinRedirect, location]);

  if (error) return <p>Auth Error: {error.message}</p>;
  if (!isAuthenticated) return <p>Loading...</p>
  return <Outlet />;  
}

export default ProtectedRoute