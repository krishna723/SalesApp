import { Line, Bar, Doughnut } from "react-chartjs-2";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchOrders } from "../features/orders/ordersSlice";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orders } = useSelector((state) => state.orders);

  const total = orders.reduce((sum, order) => sum + Number(order.amount || 0), 0);
  const pendingOrders = orders.filter((order) => order.status === "Pending").length;
  const completeOrders = orders.filter((order) => order.status === "Complete").length;

  const monthlyRevenue = new Array(12).fill(0);
  const monthlyOrders = new Array(12).fill(0);

  orders.forEach((order) => {
    const month = new Date(order.$createdAt).getMonth();
    monthlyRevenue[month] += Number(order.amount || 0);
    monthlyOrders[month] += 1;
  });

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const ordersData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Orders",
        data: monthlyOrders,
        borderColor: "#6366F1",
        backgroundColor: "rgba(99,102,241,0.2)",
        tension: 0.4,
      },
    ],
  };

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Revenue",
        data: monthlyRevenue,
        backgroundColor: "#10B981",
        borderRadius: 8,
      },
    ],
  };

  const pendingData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        label: "Orders",
        data: [completeOrders, pendingOrders],
        backgroundColor: ["#6366F1", "#EF4444"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 sm:text-3xl">Dashboard</h1>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg transition-all hover:scale-[1.02] dark:border-slate-700 dark:bg-slate-800 sm:p-6">
          <p className="text-xs text-slate-500 dark:text-slate-300 sm:text-sm">Total Orders</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100 sm:text-3xl">{orders.length}</h2>
          <p className="mt-2 text-xs text-green-500 sm:text-sm">+12% from last month</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg transition-all hover:scale-[1.02] dark:border-slate-700 dark:bg-slate-800 sm:p-6">
          <p className="text-xs text-slate-500 dark:text-slate-300 sm:text-sm">Revenue</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100 sm:text-3xl">Rs {total}</h2>
          <p className="mt-2 text-xs text-green-500 sm:text-sm">+8.2% growth</p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/orders?status=pending")}
          className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-lg transition-all hover:scale-[1.02] dark:border-slate-700 dark:bg-slate-800 sm:p-6"
        >
          <p className="text-xs text-slate-500 dark:text-slate-300 sm:text-sm">Pending Orders</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100 sm:text-3xl">{pendingOrders}</h2>
          <p className="mt-2 text-xs text-red-500 sm:text-sm">Requires attention</p>
        </button>
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:p-6">
          <h3 className="mb-3 text-base font-semibold dark:text-slate-100 sm:mb-4 sm:text-lg">Orders Over Time</h3>
          <div className="h-56 sm:h-64">
            <Line
              data={ordersData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: "top" } },
              }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:p-6">
          <h3 className="mb-3 text-base font-semibold dark:text-slate-100 sm:mb-4 sm:text-lg">Monthly Revenue</h3>
          <div className="h-56 sm:h-64">
            <Bar
              data={revenueData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:p-6">
          <h3 className="mb-3 text-base font-semibold dark:text-slate-100 sm:mb-4 sm:text-lg">Order Status</h3>
          <div className="h-40 w-40 sm:h-48 sm:w-48">
            <Doughnut
              data={pendingData}
              options={{
                responsive: true,
                plugins: { legend: { position: "bottom" } },
                maintainAspectRatio: false,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
