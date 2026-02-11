import { useEffect, useState } from "react";
import axios from "axios";
import GroceryCard from "../components/GroceryCard";
import { groceryList } from "../data/groceryList";

const Home = () => {
  const [savedGroceries, setSavedGroceries] = useState([]);
  const month = new Date().toISOString().slice(0, 7); 


  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/groceries?month=${month}`)
      .then(res => setSavedGroceries(res.data));
  }, [month]);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      
    
      <div style={{ flex: 3 }}>
        <h1>🛒 Expiry Ease</h1>

        <div className="grid">
          {groceryList.map(item => {
            const savedItem = savedGroceries.find(
              g => g.name === item.name
            );

            return (
              <GroceryCard
                key={item.id}
                item={item}
                savedItem={savedItem}
                month={month}
                setSavedGroceries={setSavedGroceries}
              />
            );
          })}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          background: "#f1f5f9",
          padding: "16px",
          borderRadius: "10px",
          height: "fit-content",
          color: "#111827"
        }}
      >
        <h3 style={{ color: "#0f172a", marginBottom: "12px" }}>
          📋 This Month Products
        </h3>

        {savedGroceries.length === 0 && (
          <p style={{ color: "#475569" }}>
            No products added yet
          </p>
        )}

        <ul style={{ paddingLeft: "0", listStyle: "none" }}>
          {savedGroceries.map(item => (
            <li
              key={item._id}
              style={{
                marginBottom: "12px",
                background: "#ffffff",
                padding: "10px",
                borderRadius: "8px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                color: "#1f2937"
              }}
            >
              <strong style={{ color: "#111827" }}>
                {item.name}
              </strong>
              <br />
              <span style={{ color: "#374151" }}>
                {item.quantity}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Home;
