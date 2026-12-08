import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Clock,
  TrendingUp,
  Search,
  Plus,
  Trash2,
  AlertTriangle,
  Leaf,
} from "lucide-react";
import "./App.css";

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Milk", category: "Dairy", qty: 2, unit: "L", expiry: "2026-12-10" },
    { id: 2, name: "Rice", category: "Grains", qty: 5, unit: "kg", expiry: "2027-06-10" },
    { id: 3, name: "Eggs", category: "Dairy", qty: 6, unit: "pcs", expiry: "2026-12-09" },
    { id: 4, name: "Tomatoes", category: "Vegetables", qty: 1, unit: "kg", expiry: "2026-12-09" },
  ]);

  const [list, setList] = useState([
    { id: 1, name: "Bread", done: false },
    { id: 2, name: "Butter", done: true },
  ]);

  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("pcs");
  const [expiry, setExpiry] = useState("");
  const [search, setSearch] = useState("");
  const [newGrocery, setNewGrocery] = useState("");

  const today = new Date("2026-12-08T00:00:00");
  const lastDate = new Date("2026-12-11T23:59:59");

  const lowStock = items.filter((i) => i.qty <= 1).length;

  const expiring = items.filter((i) => {
    const d = new Date(i.expiry + "T00:00:00");
    return d >= today && d <= lastDate;
  }).length;

  function addItem(e) {
    e.preventDefault();

    if (!name.trim() || !qty || Number(qty) <= 0 || !expiry) return;

    setItems([
      ...items,
      {
        id: Date.now(),
        name: name.trim(),
        category: "General",
        qty: Number(qty),
        unit: unit,
        expiry,
      },
    ]);

    setName("");
    setQty("");
    setUnit("pcs");
    setExpiry("");
  }

  function addGrocery(e) {
    e.preventDefault();

    if (!newGrocery.trim()) return;

    setList([
      ...list,
      {
        id: Date.now(),
        name: newGrocery.trim(),
        done: false,
      },
    ]);

    setNewGrocery("");
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <Leaf size={27} />
          <span>SmartPantry</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <div className="nav active">
          <LayoutDashboard /> Dashboard
        </div>

        <div className="nav">
          <Package /> Inventory
        </div>

        <div className="nav">
          <ShoppingCart /> Grocery List
        </div>

        <div className="nav">
          <Clock /> Expiry Tracker
        </div>

        <div className="sidebar-bottom">
          <div className="avatar">SP</div>
          <div>
            <b>My Household</b>
            <small>Personal Workspace</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <span className="welcome">
              SMART GROCERY MANAGEMENT
            </span>

            <h1>Good morning! 👋</h1>

            <p>
              Here's what's happening in your pantry today.
            </p>
          </div>

          <div className="date">
            📅 December 08, 2026
          </div>
        </header>

        <section className="stats">
          <div className="stat">
            <div className="stat-icon green">
              <Package />
            </div>
            <p>Total Items</p>
            <h2>{items.length}</h2>
            <small>In your inventory</small>
          </div>

          <div className="stat">
            <div className="stat-icon orange">
              <AlertTriangle />
            </div>
            <p>Low Stock</p>
            <h2>{lowStock}</h2>
            <small>Items need restocking</small>
          </div>

          <div className="stat">
            <div className="stat-icon red">
              <Clock />
            </div>
            <p>Expiring Soon</p>
            <h2>{expiring}</h2>
            <small>Within 3 days</small>
          </div>

          <div className="stat">
            <div className="stat-icon blue">
              <ShoppingCart />
            </div>
            <p>Shopping List</p>
            <h2>{list.filter((i) => !i.done).length}</h2>
            <small>Items remaining</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel inventory">
            <div className="panel-heading">
              <div>
                <h2>Pantry Inventory</h2>
                <p>Manage your household essentials</p>
              </div>

              <span className="badge">
                {items.length} Items
              </span>
            </div>

            <div className="search">
              <Search size={18} />

              <input
                placeholder="Search grocery items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <form className="add-form" onSubmit={addItem}>
              <input
                placeholder="Item name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="number"
                min="0.01"
                step="any"
                placeholder="Quantity"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                required
              />

              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                <option value="pcs">pcs</option>
                <option value="kg">kg</option>
                <option value="g">g</option>
                <option value="L">L</option>
                <option value="ml">ml</option>
                <option value="pack">pack</option>
                <option value="dozen">dozen</option>
              </select>

              <input
                type="date"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
              />

              <button type="submit">
                <Plus size={17} /> Add
              </button>
            </form>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ITEM</th>
                    <th>CATEGORY</th>
                    <th>QUANTITY</th>
                    <th>EXPIRY</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {items
                    .filter((i) =>
                      i.name.toLowerCase().includes(search.toLowerCase())
                    )
                    .map((i) => (
                      <tr key={i.id}>
                        <td><b>{i.name}</b></td>
                        <td>{i.category}</td>
                        <td>{i.qty} {i.unit}</td>
                        <td>{i.expiry}</td>
                        <td>
                          <button
                            type="button"
                            className="delete"
                            onClick={() =>
                              setItems(items.filter((x) => x.id !== i.id))
                            }
                          >
                            <Trash2 size={17} />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="right-column">
            <div className="panel shopping">
              <div className="panel-heading">
                <div>
                  <h2>Grocery List</h2>
                  <p>Your shopping checklist</p>
                </div>

                <ShoppingCart />
              </div>

              <form className="grocery-form" onSubmit={addGrocery}>
                <input
                  placeholder="Add grocery..."
                  value={newGrocery}
                  onChange={(e) => setNewGrocery(e.target.value)}
                />

                <button type="submit">
                  <Plus />
                </button>
              </form>

              {list.map((i) => (
                <div className="grocery-item" key={i.id}>
                  <input
                    type="checkbox"
                    checked={i.done}
                    onChange={() =>
                      setList(
                        list.map((x) =>
                          x.id === i.id
                            ? { ...x, done: !x.done }
                            : x
                        )
                      )
                    }
                  />

                  <span className={i.done ? "completed" : ""}>
                    {i.name}
                  </span>

                  <button
                    type="button"
                    className="delete"
                    onClick={() =>
                      setList(list.filter((x) => x.id !== i.id))
                    }
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}

              <p className="remaining">
                {list.filter((i) => !i.done).length} items remaining
              </p>
            </div>

            <div className="panel alerts">
              <h2>Smart Suggestions ✨</h2>

              <p>Based on your current inventory</p>

              {items
                .filter((i) => i.qty <= 1)
                .map((i) => (
                  <div className="alert orange-alert" key={i.id}>
                    <AlertTriangle />
                    <div>
                      <b>Restock {i.name}</b>
                      <small>Stock is running low</small>
                    </div>
                  </div>
                ))}

              {items
                .filter((i) => {
                  const d = new Date(i.expiry + "T00:00:00");
                  return d >= today && d <= lastDate;
                })
                .map((i) => (
                  <div className="alert red-alert" key={i.id}>
                    <Clock />
                    <div>
                      <b>{i.name} expiring soon</b>
                      <small>Use it before expiry</small>
                    </div>
                  </div>
                ))}

              {lowStock === 0 && expiring === 0 && (
                <p>Everything looks good!</p>
              )}
            </div>
          </div>
        </section>

        <footer>
          © 2026 SmartPantry · Smart Grocery & Inventory Manager

          <span>
            <TrendingUp size={15} />
            Reduce waste. Shop smarter.
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;