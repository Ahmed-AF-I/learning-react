import { Route, Routes } from "react-router";
import "./App.css";
import MasterLayout from "./components/layout/master-lyout";
import About from "./pages/About-page";
import Courses from "./pages/Courses-page";
import Home from "./pages/home-page";
import NotFounded from "./pages/not-founded-page";
import SimpleLayout from "./components/layout/simple-layout";
import CourseDetails from "./pages/course-details";
import Users from "./pages/user-page";
import ProtectedRoute from "./auth/ProtectedRoute";
import AuthCallback from "./auth/AuthCallback";

function App() {
  return (
    <>
      <main>
        <Routes>
          <Route element={<MasterLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
  
            <Route element={<ProtectedRoute />}>
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:id" element={<CourseDetails />} />
              <Route path="/users" element={<Users />} />
            </Route>
          </Route>
  
          <Route element={<SimpleLayout />}>
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="*" element={<NotFounded />} />
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
