import { Component, Suspense, lazy, useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import Shell from "@/components/Shell.jsx";
import Home from "@/pages/Home.jsx";
import { useLang } from "@/lib/i18n.js";

const Path = lazy(() => import("@/pages/Path.jsx"));
const PathModule = lazy(() => import("@/pages/PathModule.jsx"));
const Learn = lazy(() => import("@/pages/Learn.jsx"));
const Lesson = lazy(() => import("@/pages/Lesson.jsx"));
const Quiz = lazy(() => import("@/pages/Quiz.jsx"));
const Tools = lazy(() => import("@/pages/Tools.jsx"));
const BirthChart = lazy(() => import("@/pages/BirthChart.jsx"));
const Tarot = lazy(() => import("@/pages/Tarot.jsx"));
const Numerology = lazy(() => import("@/pages/Numerology.jsx"));
const About = lazy(() => import("@/pages/About.jsx"));
const NotFound = lazy(() => import("@/pages/NotFound.jsx"));

/** Shows a message instead of a blank page if something breaks. */
class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidUpdate(previous) {
    if (previous.where !== this.props.where && this.state.failed) this.setState({ failed: false });
  }
  render() {
    if (!this.state.failed) return this.props.children;
    const { t } = this.props;
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <p className="text-lg">{t("common.crash")}</p>
        <button type="button" className="btn-primary mt-5" onClick={() => window.location.reload()}>{t("common.reload")}</button>
      </div>
    );
  }
}

function ScienceRedirect() {
  return <Navigate to={`/path/${useParams().module}`} replace />;
}

export default function App() {
  const { lang, t } = useLang();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <Guard where={pathname} t={t}>
      <Suspense fallback={<p role="status" className="p-10 text-center text-muted-foreground">{t("common.loading")}…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<Shell />}>
            <Route path="/path" element={<Path />} />
            <Route path="/path/:module" element={<PathModule />} />
            <Route path="/sciences/:module" element={<ScienceRedirect />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/lesson/:slug" element={<Lesson />} />
            <Route path="/quiz/:id" element={<Quiz />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/tools/birth-chart" element={<BirthChart />} />
            <Route path="/tools/tarot" element={<Tarot />} />
            <Route path="/tools/numerology" element={<Numerology />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Guard>
  );
}
