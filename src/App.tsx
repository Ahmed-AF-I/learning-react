import { Route, Routes } from "react-router";
import "./App.css";
import MasterLayout from "./components/layout/master-lyout";
import About from "./pages/About-page";
import Courses from "./pages/Courses-page";
import Home from "./pages/home-page";
import NotFounded from "./pages/not-founded-page";
import Login from "./pages/login-page";
import SimpleLayout from "./components/layout/simple-layout";
import CourseDetails from "./pages/course-details";
import Users from "./pages/user-page";

function App() {
  return (
    <>
      <main>
        <Routes>
          <Route element={<MasterLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/users" element={<Users />} />
          </Route>

          <Route element={<SimpleLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFounded />} />
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
