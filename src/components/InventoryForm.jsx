
import { useState } from "react";

function InventoryForm({ addItem }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "kg",
    minimum: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.category ||
      !formData.quantity ||
      !formData.minimum
    ) {
      alert("Please fill in all fields!");
      return;
    }

    addItem(formData);

    setFormData({
      name: "",
      category: "",
      quantity: "",
      unit: "kg",
      minimum: "",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-5">
        Add Inventory Item
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Item name"
          value={formData.name}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
        />

        <select
          name="unit"
          value={formData.unit}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3 outline-none"
        >
          <option value="kg">kg</option>
          <option value="grams">grams</option>
          <option value="liters">liters</option>
          <option value="pieces">pieces</option>
        </select>

        <input
          type="number"
          name="minimum"
          placeholder="Minimum stock"
          value={formData.minimum}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          type="submit"
          className="md:col-span-5 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
        >
          Add Item
        </button>
      </form>
    </div>
  );
}

export default InventoryForm;

