import { useState,useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../appwrite/auth";
import { useDispatch, useSelector } from 'react-redux'
import { login, setError } from '../features/auth/authSlice'
import { Moon, Sun } from "lucide-react";

export default function Signup({ theme, onToggleTheme }) {
  const navigate = useNavigate();
  const dispatch=useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (status) navigate("/dashboard");
  }, [status, navigate]);

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      // Create user account
      await authService.createAccount({email,password,name})
       const currentUser=await authService.getCurrentUser()
          if(currentUser){
              dispatch(login({
                          name: currentUser.name,
                          email: currentUser.email,
                        }))
          }

      // Auto login after signup
      // await authService.login(email, password);

      navigate("/dashboard");
    } catch (err) {
      dispatch(setError(err.message));
      console.log("error:", err)
    } 
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-slate-900">
      <button
        type="button"
        onClick={onToggleTheme}
        className="absolute right-4 top-4 rounded-full border border-slate-200 bg-white p-1.5 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <form onSubmit={handleSignup} className="w-full max-w-md rounded-lg bg-white p-5 shadow-md sm:p-8 dark:bg-slate-800">
        <h2 className="mb-5 text-center text-xl font-bold dark:text-slate-100">Signup</h2>

        <input type="text"
         placeholder="Name" 
         className="mb-4 w-full rounded border border-slate-300 bg-white p-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100" 
         value={name}
         onChange={(e)=>setName(e.target.value)}
         required  />
        <input type="email" 
        placeholder="Email" 
        className="mb-4 w-full rounded border border-slate-300 bg-white p-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100" 
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required />
        <input type="password" 
        placeholder="Password" 
        className="mb-4 w-full rounded border border-slate-300 bg-white p-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100" 
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        required />

        <button className="w-full rounded bg-green-600 p-2 text-sm text-white hover:bg-green-700">
          Create Account
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
        <p className="mt-4 text-center text-sm dark:text-slate-300">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
