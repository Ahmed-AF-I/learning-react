import Header from "./header";
import Footer from "./footer";
import { Outlet } from "react-router";

const MasterLayout = () => {
  return (
    <>
      <main className="min-h-screen flex flex-col">
        <Header />
        <div>
          <Outlet />
        </div>
        <Footer />
      </main>
    </>
  );
};

export default MasterLayout;
