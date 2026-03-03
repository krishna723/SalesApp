import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Pencil } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  fetchOrders,
  updateOrder,
} from "../features/orders/ordersSlice";
import { calculateAging } from "../utils/aging";
import EditOrderModal from "../components/EditOrderModal";

export default function Orders() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { orders, loading, totalOrders } = useSelector((state) => state.orders);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const urlStatus = searchParams.get("status")?.toLowerCase();
  const statusFilter =
    urlStatus === "pending" || urlStatus === "complete" ? urlStatus : "all";
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    const statusForQuery =
      statusFilter === "all"
        ? "all"
        : statusFilter === "pending"
        ? "Pending"
        : "Complete";

    dispatch(fetchOrders({ page, limit, status: statusForQuery }));
  }, [dispatch, page, limit, statusFilter]);

  const handleEditClick = (order) => {
    setCurrentOrder(order);
    setIsOpen(true);
  };


  const filteredOrders = orders.filter((order) => {
    return [order.customer, order.product, order.status,order.contact]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
  });

  const totalPages = Math.max(1, Math.ceil(totalOrders / limit));
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  ).filter((pageNumber) => Math.abs(pageNumber - page) <= 2);

  return (
    <>
      <h1 className="mb-5 text-xl font-bold text-slate-800 dark:text-slate-100">Orders</h1>

      <div className="mb-6 flex flex-col sm:flex-row gap-4 sm:items-center">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by customer, product, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => {
            const nextStatus = e.target.value;
            setPage(1);
            if (nextStatus === "all") {
              setSearchParams({});
            } else {
              setSearchParams({ status: nextStatus });
            }
          }}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="complete">Complete</option>
        </select>

        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value={5}>5 / page</option>
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        
        <table className="w-full text-[11px] sm:text-xs">
          <thead className="bg-slate-50 text-slate-600 dark:bg-slate-700 dark:text-slate-200">
            <tr>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Order ID</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Customer</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Contact No</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Product</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Amount</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Delivery</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Aging</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Status</th>
              <th className="whitespace-nowrap px-4 py-3 text-left sm:px-6 sm:py-4">Action</th>
            </tr>
          </thead>
              <tbody>
      {loading
        ? [...Array(5)].map((_, i) => (
            <tr key={i} className="animate-pulse border-t dark:border-slate-700">
              {[...Array(9)].map((_, j) => (
                <td key={j} className="px-4 py-3 sm:px-6 sm:py-4">
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                </td>
              ))}
            </tr>
          ))
        : filteredOrders.map((order) => {
            const aging = calculateAging(order.deliveryDate);
            return (
              <tr
                key={order.$id}
                className={`cursor-pointer border-t dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 ${
                  aging > 5 ? "bg-red-50 dark:bg-red-950/40" : ""
                }`}
                onClick={() => navigate(`/orders/${order.$id}`)}
              >
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">{order.orderId || order.$id}</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">{order.customer}</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">{order.contact || "-"}</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">{order.product}</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">${order.amount}</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">{order.deliveryDate}</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">{aging} days</td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status.toLowerCase() === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 sm:px-6 sm:py-4">
                  <Pencil
                    size={16}
                    className="text-slate-500 hover:text-indigo-600 dark:text-slate-300"
                    onClick={(e) => {
                      e.stopPropagation(); // prevent row click
                      handleEditClick(order);
                    }}
                  />
                </td>
              </tr>
            );
          })}
    </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Page {page} of {totalPages} • Total {totalOrders} orders
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={page === 1}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-slate-100"
          >
            Previous
          </button>

          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => setPage(pageNumber)}
              className={`rounded-lg px-3 py-1.5 text-xs ${
                pageNumber === page
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-100"
              }`}
            >
              {pageNumber}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={page === totalPages}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-slate-100"
          >
            Next
          </button>
        </div>
      </div>

      {/* Edit Modal */}

    <EditOrderModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        order={currentOrder}
        onUpdate={(updatedOrder) => {
        dispatch(
          updateOrder({
            id: updatedOrder.$id,
            data: {
              customer: updatedOrder.customer,
              contact: updatedOrder.contact,
              address: updatedOrder.address,
              orderDate: updatedOrder.orderDate,
              product: updatedOrder.product,
              size: updatedOrder.size,
              amount: updatedOrder.amount,
              status: updatedOrder.status,
              deliveryDate: updatedOrder.deliveryDate,
            },
          })
        );
        setIsOpen(false);
      }}
    />
     
    </>
  );
}
