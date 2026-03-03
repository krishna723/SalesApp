import { useState,useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login, setError } from "../features/auth/authSlice";
import authService from "../appwrite/auth";
import { useSelector } from "react-redux";
import { Moon, Sun } from "lucide-react";

export default function Login({ theme, onToggleTheme }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
   const { status, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (status) {
      navigate("/dashboard");
    }
  }, [status,navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Create email session
  const session=await authService.login({email,password})
      // Get logged-in user
      if(session){
        const user = await authService.getCurrentUser();

        dispatch(
          login({
            name: user.name,
            email: user.email,
          })
        );
        navigate("/dashboard");
      }
      

      
    } catch (err) {
      dispatch(setError(err.message));
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-900">
      <button
        type="button"
        onClick={onToggleTheme}
        className="absolute right-4 top-4 rounded-full border border-slate-200 bg-white p-1.5 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800"
      >
        <h2 className="mb-5 text-xl font-bold text-slate-800 dark:text-slate-100">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full rounded-xl bg-slate-100 p-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-slate-100"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-5 w-full rounded-xl bg-slate-100 p-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-slate-100"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button className="w-full rounded-xl bg-indigo-600 p-2.5 text-sm text-white hover:bg-indigo-700">
          Sign In
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
        {/* Signup Link */}
        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-300">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}
