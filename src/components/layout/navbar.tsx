import { Link } from "react-router"

const Navbar = () => {
  return (
    <>
      <section className="space-x-4 text-gray-400 text-[17px]">
        <Link to={'/'}>Home</Link>
        <Link to={'/courses'}>Courses</Link>
        <Link to={'/about'}>About</Link>
      </section>
    </>
  )
}

export default Navbar