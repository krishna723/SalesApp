import { useEffect, useState } from "react";

export default function EditOrderModal({
  isOpen,
  onClose,
  order,
  onUpdate,
}) {
  const [formData, setFormData] = useState(order);

  // Sync when order changes
  useEffect(() => {
    setFormData(order);
  }, [order]);

  if (!isOpen || !formData) return null;

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl bg-white shadow-2xl dark:bg-slate-800">

        {/* Header */}
        <div className="flex items-center justify-between border-b p-6 dark:border-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              Edit Order
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-300">
              Update customer and order details
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 flex-1">
          <form
            id="editOrderForm"
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Customer Info */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase text-slate-500 dark:text-slate-300">
                Customer Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <Input
                  label="Customer Name"
                  value={formData.customer}
                  onChange={(v) => handleChange("customer", v)}
                />

                <Input
                  label="Contact"
                  value={formData.contact}
                  onChange={(v) => handleChange("contact", v)}
                />

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-200">
                    Address
                  </label>
                  <textarea
                    rows="3"
                    value={formData.address}
                    onChange={(e) =>
                      handleChange("address", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  />
                </div>
              </div>
            </div>

            {/* Order Info */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase text-slate-500 dark:text-slate-300">
                Order Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <Input
                  label="Product"
                  value={formData.product}
                  onChange={(v) => handleChange("product", v)}
                />

                <Input
                  label="Size"
                  value={formData.size}
                  onChange={(v) => handleChange("size", v)}
                />

                <Input
                  label="Amount ($)"
                  type="number"
                  value={formData.amount}
                  onChange={(v) => handleChange("amount", v)}
                />

                <Input
                  label="Order Date"
                  type="date"
                  value={formData.orderDate}
                  onChange={(v) => handleChange("orderDate", v)}
                />

                <Input
                  label="Delivery Date"
                  type="date"
                  value={formData.deliveryDate}
                  onChange={(v) => handleChange("deliveryDate", v)}
                />

                {/* Status */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-200">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      handleChange("status", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Complete">Complete</option>
                  </select>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      formData.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {formData.status}
                  </span>
                </div>

              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 border-t p-6 dark:border-slate-700">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-2 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="editOrderForm"
            className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-md"
          >
            Update Order
          </button>
        </div>
      </div>
    </div>
  );
}

/* Reusable Input Component */
function Input({ label, value, onChange, type = "text" }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-600 dark:text-slate-200">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
      />
    </div>
  );
}
