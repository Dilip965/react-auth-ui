import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import Login from "./Component/Login";
import Signup from "./Component/Signup";
import Dashboard from "./Component/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn={isLoggedIn} />

      <div className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/login" />}
          />

          <Route
            path="/login"
            element={
              <Login onLoginSuccess={() => setIsLoggedIn(true)} />
            }
          />

          <Route
            path="/signup"
            element={<Signup />}
          />

          <Route
            path="/dashboard"
            element={
              isLoggedIn ? (
                <Dashboard onLogout={() => setIsLoggedIn(false)} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
