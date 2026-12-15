import { Outlet } from "react-router"

const SimpleLayout = () => {
  return (
    <>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default SimpleLayout