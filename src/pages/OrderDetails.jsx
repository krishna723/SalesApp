import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
  CalendarDays,
  CircleDollarSign,
  Package,
  Phone,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import orderService from "../appwrite/orderService";
import EditOrderModal from "../components/EditOrderModal";
import { updateOrder } from "../features/orders/ordersSlice";

export default function OrderDetails() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { orders, loading } = useSelector((state) => state.orders);
  const [order, setOrder] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);

  const handleEditClick = (selectedOrder) => {
    setOrder(selectedOrder);
    setIsOpen(true);
  };

  useEffect(() => {
    const foundOrder = orders.find((o) => o.$id === id);
    if (foundOrder) {
      setOrder(foundOrder);
      return;
    }

    const fetchOrder = async () => {
      try {
        setLocalLoading(true);
        const data = await orderService.getOrder(id);
        setOrder(data);
      } catch {
        toast.error("Order not found");
      } finally {
        setLocalLoading(false);
      }
    };

    fetchOrder();
  }, [orders, id]);

  if (loading || localLoading) {
    return (
      <p className="mt-10 text-center text-gray-500 dark:text-slate-300">
        Loading...
      </p>
    );
  }

  if (!order) {
    return (
      <p className="mt-10 text-center font-semibold text-red-500">
        Order not found
      </p>
    );
  }

  const amount = Number(order.amount || 0);
  const advancePayment = Number(order.advancePayment || 0);
  const balance = amount - advancePayment;

  const statusStyles =
    order.status?.toLowerCase() === "pending"
      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200"
      : "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 p-3 sm:p-4 md:space-y-6 md:p-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
              Order Summary
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {order.product}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-300">
              Customer: {order.customer}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Order ID: {order.orderId || order.$id}
            </p>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles}`}
            >
              {order.status}
            </span>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
            <button
              onClick={() => handleEditClick(order)}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs text-white shadow-sm transition hover:bg-indigo-700"
              aria-label="Edit Order"
            >
              Edit Order
            </button>
            <button
              onClick={() => window.print()}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs text-white shadow-sm transition hover:bg-emerald-700"
              aria-label="Print Bill"
            >
              Print Bill
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:gap-6 lg:grid-cols-3">
        <div className="space-y-5 md:space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-4 text-xs font-semibold text-slate-900 dark:text-slate-100">
              Customer Details
            </h3>

            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              <InfoRow
                icon={<User size={16} />}
                label="Name"
                value={order.customer}
              />
              <InfoRow
                icon={<Phone size={16} />}
                label="Contact"
                value={order.contact || "-"}
              />
              <div className="md:col-span-2">
                <InfoRow label="Address" value={order.address || "-"} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-4 text-xs font-semibold text-slate-900 dark:text-slate-100">
              Order Details
            </h3>

            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              <InfoRow label="Order ID" value={order.orderId || order.$id} />
              <InfoRow
                icon={<Package size={16} />}
                label="Product"
                value={order.product}
              />
              <InfoRow label="Size" value={order.size || "-"} />
              <InfoRow
                icon={<CalendarDays size={16} />}
                label="Order Date"
                value={order.orderDate || "-"}
              />
              <InfoRow
                icon={<CalendarDays size={16} />}
                label="Delivery Date"
                value={order.deliveryDate || "-"}
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-4 text-xs font-semibold text-slate-900 dark:text-slate-100">
            Payment Snapshot
          </h3>

          <div className="space-y-4">
            <InfoRow
              icon={<CircleDollarSign size={16} />}
              label="Total Amount"
              value={`Rs ${amount.toFixed(2)}`}
            />
            <InfoRow
              label="Advance Paid"
              value={`Rs ${advancePayment.toFixed(2)}`}
            />
            <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-700/50">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-300">
                Remaining Balance
              </p>
              <p className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                Rs {balance.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <EditOrderModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        order={order}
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
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="space-y-1">
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
        {icon}
        {label}
      </p>
      <p className="break-words text-xs font-semibold text-slate-900 dark:text-slate-100">
        {value}
      </p>
    </div>
  );
}
