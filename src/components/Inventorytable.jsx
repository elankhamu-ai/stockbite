
function InventoryTable({ items, deleteItem, updateQuantity }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-gray-800">
          Inventory List
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Manage your restaurant ingredients
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Item
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Category
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Quantity
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Status
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-10 text-center text-gray-500"
                >
                  No inventory items found.
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const isLowStock =
                  item.quantity <= item.minimum;

                return (
                  <tr
                    key={item.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    {/* Item */}
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">
                        {item.name}
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="text-gray-600">
                        {item.category}
                      </span>
                    </td>

                    {/* Quantity */}
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-800">
                        {item.quantity} {item.unit}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          isLowStock
                            ? "bg-red-100 text-red-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {isLowStock
                          ? "Low Stock"
                          : "In Stock"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, 1)
                          }
                          className="w-8 h-8 rounded-lg bg-green-500 hover:bg-green-600 text-white font-bold"
                        >
                          +
                        </button>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, -1)
                          }
                          className="w-8 h-8 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-bold"
                        >
                          −
                        </button>

                        <button
                          onClick={() =>
                            deleteItem(item.id)
                          }
                          className="px-3 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InventoryTable;

