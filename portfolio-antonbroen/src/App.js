import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ProjectsPage from "./components/ProjectsPage"; // new
import './App.css';

function MainFooter() {
  const location = useLocation();
  // Only show footer if not on /projects
  if (location.pathname === "/projects") return null;
  return (
    <footer className="site-footer">
      antonbroen &nbsp;|&nbsp; 2025
    </footer>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Main one-page portfolio */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <ln></ln>           
                <Projects />
                <ln></ln>
                <About />
                <ln></ln>
                <Contact />
                <MainFooter />
              </>
            }
          />

          {/* Separate full Projects page */}
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
        
      </Router>
    </LanguageProvider>
  );
}

export default App;