
import {
  useEffect,
  useRef,
  lazy,
  Suspense,
} from "react";

import {
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const AboutMe = lazy(() => import("./components/portfolio/AboutMe"));
const Experience = lazy(() => import("./components/portfolio/Experience"));
const Projects = lazy(() => import("./components/portfolio/Projects"));
const Cybersecurity = lazy(() => import("./components/portfolio/Cybersecurity"));
const Certifications = lazy(() => import("./components/portfolio/Certifications"));
const Education = lazy(() => import("./components/portfolio/Education"));
const Resume = lazy(() => import("./components/portfolio/Resume"));
const Contact = lazy(() => import("./components/portfolio/Contact"));

const pageTitles = {
  "/": "Home",
  "/about": "About Me",
  "/experience": "Experience",
  "/projects": "Projects",
  "/cybersecurity": "Cybersecurity",
  "/certifications": "Certifications",
  "/education": "Education",
  "/resume": "Résumé",
  "/contact": "Contact",
};

function PageNavigation() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const title = pageTitles[pathname] || "Page Not Found";

    document.title = `${title} | Faozia's Secret Garden`;

    if (previousPath.current !== pathname) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });

      document
        .getElementById("main-content")
        ?.focus({ preventScroll: true });
    }

    previousPath.current = pathname;
  }, [pathname]);

  return null;
}

function PageLoading() {
  return (
    <div
      className="page-loading"
      role="status"
      aria-live="polite"
    >
      Loading page...
    </div>
  );
}

function NotFound() {
  return (
    <section className="not-found-page">
      <p className="not-found-code">404</p>

      <h1>Lost in the Garden?</h1>

      <p>
        The page you are looking for could not be found.
        Let's find our way back.
      </p>

      <Link to="/" className="not-found-link">
        Return to Home
      </Link>
    </section>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <>
      <PageNavigation />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {!isHome && (
        <header className="interior-navigation">
          <Navbar />
        </header>
      )}

      <main
        id="main-content"
        tabIndex={-1}
        className={isHome ? "home-page" : "interior-page"}
      >
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutMe />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/cybersecurity" element={<Cybersecurity />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/education" element={<Education />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
