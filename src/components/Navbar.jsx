import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { LogOut, Menu, Moon, Sun } from "lucide-react";
import authService from "../appwrite/auth";

export default function Navbar({ theme, onToggleTheme, onOpenSidebar }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = async() => {
    await authService.logout().then(()=>{
            dispatch(logout())
        })
    navigate("/");
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5 sm:px-6 dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="rounded-full border border-slate-200 bg-white p-1 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={14} />
        </button>

        <h1 className="min-w-0 max-w-[130px] truncate text-xs font-semibold text-slate-700 sm:max-w-none sm:text-sm dark:text-slate-100">
          Welcome, {user?.name}
        </h1>
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-full border border-slate-200 bg-white p-1 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1 rounded-lg bg-red-500 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-red-600 sm:text-xs"
        >
          <LogOut size={12} />
          Logout
        </button>
      </div>
    </div>
  );
}
