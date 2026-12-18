import { NavLink } from "react-router";
import { useAuth } from "react-oidc-context";

type NavLinkProps = {
  isActive: boolean;
};

const Navbar = () => {
  const auth = useAuth();

  const navLinkClass = ({ isActive }: NavLinkProps): string =>
    isActive ? "nav-link-is-active" : "";

  return (
    <section className="flex items-center gap-4 text-gray-400 text-[17px]">
      <NavLink to="/" className={navLinkClass}>Home</NavLink>
      <NavLink to="/courses" className={navLinkClass}>Courses</NavLink>
      <NavLink to="/about" className={navLinkClass}>About</NavLink>
      <NavLink to="/users" className={navLinkClass}>Users</NavLink>

      {auth.isAuthenticated ? (
        <button onClick={() => auth.signoutRedirect()}>
          Logout ({auth.user?.profile.preferred_username})
        </button>
      ) : (
        <button
          onClick={() => auth.signinRedirect()}
          disabled={auth.isLoading}
        >
          Login
        </button>
      )}
    </section>
  );
};

export default Navbar;