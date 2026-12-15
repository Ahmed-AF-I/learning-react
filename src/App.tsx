import { Route, Routes } from "react-router";
import "./App.css";
import Footer from "./components/layout/footer";
import Header from "./components/layout/header";
import About from "./pages/About-page";
import Courses from "./pages/Courses-page";
import Home from "./pages/home-page";
import NotFounded from "./pages/not-founded-page";

function App() {
  return (
    <>
      <main className="min-h-screen flex flex-col">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/error" element={<NotFounded />} />
        </Routes>
        <Footer />
      </main>
    </>
  );
}

export default App;
