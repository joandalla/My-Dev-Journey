import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { withAuth } from "./hoc/withAuth";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Snippets from "./pages/Snippets";
import Notes from "./pages/Notes";
import ApiPlayground from "./pages/ApiPlayground";
import Login from "./pages/Login";
import Register from "./pages/Register";

const ProtectedDashboard = withAuth(Dashboard);
const ProtectedProjects = withAuth(Projects);
const ProtectedSnippets = withAuth(Snippets);
const ProtectedNotes = withAuth(Notes);
const ProtectedApiPlayground = withAuth(ApiPlayground);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<ProtectedDashboard />} />
              <Route path="projects" element={<ProtectedProjects />} />
              <Route path="snippets" element={<ProtectedSnippets />} />
              <Route path="notes" element={<ProtectedNotes />} />
              <Route
                path="api-playground"
                element={<ProtectedApiPlayground />}
              />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
