import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createOrder } from "../features/orders/ordersSlice";
import BillPrintPopup from "../components/BillPrintPopup";
import { sendSmsByApi } from "../utils/smsApi";

const generateOrderId = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORD-${year}${month}${day}-${randomPart}`;
};

export default function CreateOrder() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [printOrder, setPrintOrder] = useState(null);
  const [showAfterSavePopup, setShowAfterSavePopup] = useState(false);
  const [savedOrder, setSavedOrder] = useState(null);

  const [form, setForm] = useState({
    orderId: generateOrderId(),
    customer: "",
    contact: "",
    address: "",
    orderDate: "",
    product: "",
    size: "",
    amount: "",
    advancePayment: "",
    status: "Pending",
    deliveryDate: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const createdOrder = await dispatch(createOrder(form)).unwrap();
      toast.success("Order saved successfully!");
      setSavedOrder({
        ...form,
        appwriteId: createdOrder?.$id,
      });
      setShowAfterSavePopup(true);
      setForm((prev) => ({
        ...prev,
        orderId: generateOrderId(),
      }));
    } catch (error) {
      toast.error(error);
    }
  };

  const sendOnSms = async () => {
    if (!savedOrder) return;

    const balance =
      Number(savedOrder.amount || 0) -
      Number(savedOrder.advancePayment || 0);

    const message = `
  Order Bill
  Order ID : ${savedOrder.orderId || savedOrder.appwriteId || "-"}
  Customer : ${savedOrder.customer}
  Product  : ${savedOrder.product}
  Amount   : ?${savedOrder.amount}
  Advance  : ?${savedOrder.advancePayment || 0}
  Balance  : ?${balance}
  Delivery : ${savedOrder.deliveryDate}
  `;

    const phoneNumber = String(savedOrder.contact || "").replace(/\D/g, "");
    if (!phoneNumber) {
      toast.error("Contact number missing for SMS");
      return;
    }

    try {
      const apiResult = await sendSmsByApi({
        to: phoneNumber,
        message: message.trim(),
      });

      if (apiResult.sent) {
        toast.success("SMS sent successfully");
        return;
      }
    } catch {
      // fallback to opening SMS composer
    }

    const smsUrl = `sms:${phoneNumber}?body=${encodeURIComponent(
      message.trim()
    )}`;
    window.open(smsUrl, "_self");
    toast("Opened SMS app");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-3 sm:p-4 dark:bg-slate-900">
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-800">
        <h2 className="mb-5 text-base font-semibold text-slate-800 sm:text-lg dark:text-slate-100">
          Order Details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-5">
            <div>
              <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                Order ID
              </label>
              <input
                type="text"
                value={form.orderId}
                readOnly
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-xs text-slate-700 outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                Customer Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.customer}
                onChange={(e) =>
                  setForm({ ...form, customer: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                placeholder="Enter customer name"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={form.contact}
                onChange={(e) =>
                  setForm({ ...form, contact: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                placeholder="Enter contact number"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                Address <span className="text-red-500">*</span>
              </label>
              <textarea
                rows="3"
                value={form.address}
                onChange={(e) =>
                  setForm({ ...form, address: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                placeholder="Enter full address"
                required
              />
            </div>
          </div>

          <div className="space-y-5 border-t pt-6 dark:border-slate-700">
            <h3 className="text-sm font-medium text-slate-800 dark:text-slate-100">
              Product Information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  Product <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.product}
                  onChange={(e) =>
                    setForm({ ...form, product: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  Size
                </label>
                <select
                  value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                >
                  <option value="">Select size</option>
                  <option value="S">Small (S)</option>
                  <option value="M">Medium (M)</option>
                  <option value="L">Large (L)</option>
                  <option value="XL">Extra Large (XL)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  Amount <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) =>
                    setForm({ ...form, amount: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  placeholder="Enter order amount"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  Advance Payment
                </label>
                <input
                  type="number"
                  value={form.advancePayment}
                  onChange={(e) =>
                    setForm({ ...form, advancePayment: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  placeholder="Enter advance amount"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                >
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-5 border-t pt-6 dark:border-slate-700 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                Order Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={form.orderDate}
                onChange={(e) =>
                  setForm({ ...form, orderDate: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-200">
                Delivery Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={form.deliveryDate}
                onChange={(e) =>
                  setForm({ ...form, deliveryDate: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                required
              />
            </div>
          </div>

          <div className="border-t pt-6 dark:border-slate-700">
            <div className="text-left text-xs font-medium text-slate-700 sm:text-right dark:text-slate-200">
              Remaining Balance: ?{" "}
              {form.amount && form.advancePayment
                ? Number(form.amount) - Number(form.advancePayment)
                : form.amount || 0}
            </div>
            <button
              type="submit"
              className="mt-3 w-full rounded-lg bg-indigo-600 px-5 py-2 text-xs font-medium text-white transition hover:bg-indigo-700 sm:mt-2 sm:w-auto"
            >
              Save Order
            </button>
          </div>
        </form>
      </div>

      {showAfterSavePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3">
          <div className="w-full max-w-sm rounded-xl bg-white p-4 shadow-lg sm:p-6 dark:bg-slate-800">
            <h3 className="mb-4 text-sm font-semibold text-slate-800 dark:text-slate-100">
              Order saved successfully
            </h3>

            <div className="space-y-3">
              <button
                onClick={() => setPrintOrder(savedOrder)}
                className="w-full rounded-lg bg-indigo-600 py-2 text-xs text-white hover:bg-indigo-700"
              >
                Print Bill
              </button>

              <button
                onClick={sendOnSms}
                className="w-full rounded-lg bg-green-600 py-2 text-xs text-white hover:bg-green-700"
              >
                Send on SMS
              </button>

              <button
                onClick={() => {
                  setShowAfterSavePopup(false);
                  navigate("/orders");
                }}
                className="w-full rounded-lg border border-slate-300 py-2 text-xs dark:border-slate-600 dark:text-slate-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {printOrder && (
        <BillPrintPopup
          order={printOrder}
          onClose={() => setPrintOrder(null)}
        />
      )}
    </div>
  );
}

