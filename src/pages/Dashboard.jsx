import { Line, Bar, Doughnut } from "react-chartjs-2";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchOrders
} from "../features/orders/ordersSlice";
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

  const total = orders.reduce((sum, order) => {
    return sum + Number(order.amount);
  }, 0);

  //Pending order count
  const pendingOrders = orders.filter(
  (order) => order.status === "Pending"
  ).length;

  //complete order count
  const completeOrders = orders.filter(
  (order) => order.status === "Complete"
  ).length;

// monthly revenue
const monthlyRevenue = new Array(12).fill(0);
const monthlyOrders=new Array(12).fill(0);

orders.forEach((order) => {
  const month = new Date(order.$createdAt).getMonth(); 
  // getMonth() returns 0-11 (Jan = 0)

  monthlyRevenue[month] += Number(order.amount || 0);
  monthlyOrders[month] += 1;
});

useEffect(() => {
  dispatch(fetchOrders());
}, [dispatch]);

  
  // Sample data
  const ordersData = {
    labels: ["Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"],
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
    labels: ["Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets: [
      {
        label: "Revenue ($)",
        data:monthlyRevenue ,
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
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="transform rounded-2xl border border-slate-200 bg-white p-6 shadow-lg transition-all hover:scale-105 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-300">Total Orders</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800 dark:text-slate-100">{orders.length}</h2>
          <p className="text-green-500 text-sm mt-2">+12% from last month</p>
        </div>

        <div className="transform rounded-2xl border border-slate-200 bg-white p-6 shadow-lg transition-all hover:scale-105 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-300">Revenue</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800 dark:text-slate-100">₹ {total}</h2>
          <p className="text-green-500 text-sm mt-2">+8.2% growth</p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/orders?status=pending")}
          className="transform rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-lg transition-all hover:scale-105 dark:border-slate-700 dark:bg-slate-800"
        >
          <p className="text-sm text-slate-500 dark:text-slate-300">Pending Orders</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800 dark:text-slate-100">{pendingOrders}</h2>
          <p className="text-red-500 text-sm mt-2">Requires attention</p>
        </button>
      </div>

      {/* Charts Section */}
      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Orders Over Time */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-4 text-lg font-semibold dark:text-slate-100">Orders Over Time</h3>
          <div className="h-64">
            <Line
              data={ordersData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: "top" } }
              }}
            />
          </div>
        </div>

        {/* Revenue */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-4 text-lg font-semibold dark:text-slate-100">Monthly Revenue</h3>
          <div className="h-64">
            <Bar
              data={revenueData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
              }}
            />
          </div>
        </div>

        {/* Pending Orders (Smaller Doughnut) */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-4 text-lg font-semibold dark:text-slate-100">Order Status</h3>
          <div className="w-48 h-48">
            <Doughnut 
              data={pendingData} 
              options={{ 
                responsive: true, 
                plugins: { legend: { position: "right" } },
                maintainAspectRatio: false
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
