import { useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router";

const AuthCallback = () => {

  const { isAuthenticated, user, error } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      const state = user?.state as { returnTo?: string } | undefined;
      navigate(state?.returnTo ?? "/", { replace: true })
    }
  }, [isAuthenticated, user, navigate]);

  if (error) return <p>Login failed: {error.message}</p>;
  return <p>Signing you in...</p>;
}

export default AuthCallback