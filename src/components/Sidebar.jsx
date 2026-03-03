import { NavLink } from "react-router-dom";
import { LayoutDashboard, ShoppingCart, ListOrdered } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="h-screen w-64 border-r border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-2xl font-bold text-indigo-600 mb-10">
        BD Printers
      </h2>

      <nav className="space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              isActive
                ? "bg-indigo-50 text-indigo-600 dark:bg-slate-700 dark:text-indigo-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
            }`
          }
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/create-order"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              isActive
                ? "bg-indigo-50 text-indigo-600 dark:bg-slate-700 dark:text-indigo-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
            }`
          }
        >
          <ShoppingCart size={18} />
          Create Order
        </NavLink>

        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              isActive
                ? "bg-indigo-50 text-indigo-600 dark:bg-slate-700 dark:text-indigo-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
            }`
          }
        >
          <ListOrdered size={18} />
          Orders
        </NavLink>
      </nav>
    </div>
  );
}
