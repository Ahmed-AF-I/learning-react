import type { AuthProviderProps } from "react-oidc-context";

export const oicdConfig: AuthProviderProps = {
  authority: import.meta.env.VITE_KEYCLOAK_AUTHORITY,
  client_id: "courses-frontend",
  redirect_uri: `${window.location.origin}/auth/callback`,
  // remove ?code=...&state=... from the URL after login
  scope: "openid profile email",

  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};