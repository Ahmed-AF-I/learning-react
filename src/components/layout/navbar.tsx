import { NavLink } from "react-router"

type NavLinkProps = {
  isActive: boolean;
}

const Navbar = () => {

  const navLinkClass = ({ isActive }: NavLinkProps): string => 
    isActive ? "nav-link-is-active" : "";
  
  return (
    <>
      <section className="space-x-4 text-gray-400 text-[17px]">
        <NavLink to={'/'} className={navLinkClass}>Home</NavLink>
        <NavLink to={'/courses'} className={navLinkClass}>Courses</NavLink>
        <NavLink to={'/about'} className={navLinkClass}>About</NavLink>
        <NavLink to={'/users'}>Users</NavLink>
        <NavLink to={'/login'}>Login</NavLink>
      </section>
    </>
  )
}

export default Navbar