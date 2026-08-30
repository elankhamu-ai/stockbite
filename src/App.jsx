import { useState } from "react";
import Header from "./components/Header";
import StatsCard from "./components/StatsCard";
import InventoryForm from "./components/InventoryForm";
import InventoryTable from "./components/InventoryTable";
import Footer from "./components/Footer";


function App() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Tomatoes",
      category: "Vegetables",
      quantity: 25,
      unit: "kg",
      minimum: 10,
    },
    {
      id: 2,
      name: "Chicken",
      category: "Meat",
      quantity: 8,
      unit: "kg",
      minimum: 10,
    },
    {
      id: 3,
      name: "Rice",
      category: "Grains",
      quantity: 50,
      unit: "kg",
      minimum: 15,
    },
  ]);

  const [search, setSearch] = useState("");

  const addItem = (item) => {
    setItems([
      ...items,
      {
        ...item,
        id: Date.now(),
        quantity: Number(item.quantity),
        minimum: Number(item.minimum),
      },
    ]);
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(0, item.quantity + amount),
            }
          : item
      )
    );
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockItems = items.filter(
    (item) => item.quantity <= item.minimum
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <StatsCard
            title="Total Items"
            value={items.length}
            icon="📦"
            color="bg-blue-500"
          />

          <StatsCard
            title="Low Stock"
            value={lowStockItems.length}
            icon="⚠️"
            color="bg-red-500"
          />

          <StatsCard
            title="Categories"
            value={new Set(items.map((item) => item.category)).size}
            icon="🍽️"
            color="bg-green-500"
          />
        </div>

        {/* Inventory Form */}
        <InventoryForm addItem={addItem} />

        {/* Search */}
        <div className="mt-8 mb-4">
          <input
            type="text"
            placeholder="🔍 Search inventory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Inventory Table */}
        <InventoryTable
          items={filteredItems}
          deleteItem={deleteItem}
          updateQuantity={updateQuantity}
        />
      </main>
    </div>
  );
}

export default App;