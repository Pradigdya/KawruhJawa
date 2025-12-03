import { useMemo, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import Sidebar from "./components/sidebar/Sidebar.jsx";
import FloatingToggleButton from "./components/ui/FloatingToggleButton.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import QuizDetailPage from "./pages/QuizDetailPage.jsx";
import MateriPage from "./pages/MateriPage.jsx";
import KosakataPage from "./pages/KosakataPage.jsx";
import PunokawanPage from "./pages/PunokawanPage.jsx";
import TatabasaPage from "./pages/TatabasaPage.jsx";
import BudayaPage from "./pages/BudayaPage.jsx";
import MateriDetailPage from "./pages/MateriDetailPage.jsx";
import GuruDashboardPage from "./pages/GuruDashboardPage.jsx";
import AdminDashboardPage from "./pages/AdminDashboardPage.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

function AppRoutes() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [theme, setTheme] = useState("dark");
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");

  const appWrapperClass = useMemo(() => {
    const classes = ["app-wrapper"];
    if (!isSidebarOpen) {
      classes.push("has-hidden-sidebar");
    }
    if (isAdminRoute) {
      classes.push("admin-route");
    }
    return classes.join(" ");
  }, [isSidebarOpen, isAdminRoute]);

  useEffect(() => {
    if (!document.body.className) {
      document.body.className = "theme-dark";
    }
    document.body.className = theme === "light" ? "theme-light" : "theme-dark";
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/*"
        element={
          <>
            {!isAdminRoute && <FloatingToggleButton isVisible={!isSidebarOpen} onToggle={() => setIsSidebarOpen(true)} />}
            <div className={appWrapperClass}>
              {!isAdminRoute && <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen((prev) => !prev)} theme={theme} onThemeToggle={toggleTheme} />}
              <Routes>
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <DashboardPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/materi"
                  element={
                    <ProtectedRoute>
                      <MateriPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/materi/kosakata"
                  element={
                    <ProtectedRoute>
                      <KosakataPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/materi/punokawan"
                  element={
                    <ProtectedRoute>
                      <PunokawanPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/materi/tatabasa"
                  element={
                    <ProtectedRoute>
                      <TatabasaPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/materi/budaya"
                  element={
                    <ProtectedRoute>
                      <BudayaPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/materi/detail/:id"
                  element={
                    <ProtectedRoute>
                      <MateriDetailPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/about"
                  element={
                    <ProtectedRoute>
                      <AboutPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quiz"
                  element={
                    <ProtectedRoute>
                      <QuizPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quiz/:id"
                  element={
                    <ProtectedRoute>
                      <QuizDetailPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/guru/dashboard"
                  element={
                    <ProtectedRoute requiredRole="guru">
                      <GuruDashboardPage isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <AdminDashboardPage theme={theme} onThemeToggle={toggleTheme} />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
          </>
        }
      />
    </Routes>
  );
}

export default App;


