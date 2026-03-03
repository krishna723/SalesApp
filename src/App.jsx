import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateOrder from "./pages/CreateOrder";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";  


import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import authService from "./appwrite/auth";
import {login,setLoading ,logout} from './features/auth/authSlice'
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";



function App() {
  const dispatch = useDispatch();
  const { loading, status } = useSelector((state) => state.auth);
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    const checkSession = async () => {
      dispatch(setLoading(true))
      try {
        const user = await authService.getCurrentUser()
        
        if (user) {
          dispatch(
            login({
              name: user.name,
              email: user.email,
            })
          );
        }
      } catch {
        dispatch(logout());
      }finally {
        dispatch(setLoading(false)); // ✅ VERY IMPORTANT
      }
    };

    checkSession();
  }, [dispatch]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  if (loading) {
    // Block render until session check finishes
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
       <div className="w-16 h-16 border-4 border-indigo-600 border-dashed rounded-full animate-spin"></div>
      </div>
    )
  }
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              !status ? (
                <Login theme={theme} onToggleTheme={toggleTheme} />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />
          <Route
            path="/signup"
            element={
              !status ? (
                <Signup theme={theme} onToggleTheme={toggleTheme} />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute><Layout theme={theme} onToggleTheme={toggleTheme} /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-order" element={<CreateOrder />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:id" element={<OrderDetails />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
