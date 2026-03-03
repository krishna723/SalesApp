import { NavLink } from "react-router-dom";
import { LayoutDashboard, ShoppingCart, ListOrdered } from "lucide-react";

export default function Sidebar({ onNavigate }) {
  const handleNavigate = () => {
    if (onNavigate) onNavigate();
  };

  return (
    <div className="h-screen w-56 border-r border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-8 text-lg font-bold text-indigo-600">
        BD Printers
      </h2>

      <nav className="space-y-2">
        <NavLink
          to="/dashboard"
          onClick={handleNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
              isActive
                ? "bg-indigo-50 text-indigo-600 dark:bg-slate-700 dark:text-indigo-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
            }`
          }
        >
          <LayoutDashboard size={15} />
          Dashboard
        </NavLink>

        <NavLink
          to="/create-order"
          onClick={handleNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
              isActive
                ? "bg-indigo-50 text-indigo-600 dark:bg-slate-700 dark:text-indigo-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
            }`
          }
        >
          <ShoppingCart size={15} />
          Create Order
        </NavLink>

        <NavLink
          to="/orders"
          onClick={handleNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
              isActive
                ? "bg-indigo-50 text-indigo-600 dark:bg-slate-700 dark:text-indigo-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
            }`
          }
        >
          <ListOrdered size={15} />
          Orders
        </NavLink>
      </nav>
    </div>
  );
}
