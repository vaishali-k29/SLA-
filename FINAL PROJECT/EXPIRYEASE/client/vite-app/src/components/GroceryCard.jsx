import { useState, useEffect } from "react";
import axios from "axios";
import Notification from "./Notification";
import { checkExpiryStatus } from "../utils/dateUtils";

const GroceryCard = ({ item, savedItem, month, setSavedGroceries }) => {
  const [quantity, setQuantity] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

 
  useEffect(() => {
    if (savedItem) {
      setQuantity(savedItem.quantity ?? "");
      setExpiryDate(savedItem.expiryDate?.slice(0, 10) ?? "");
    } else {
      setQuantity("");
      setExpiryDate("");
    }
  }, [savedItem]);

  
  const addItem = async () => {
    if (!quantity) return alert("Enter quantity");

    const res = await axios.post("http://localhost:5000/api/groceries", {
      name: item.name,
      quantity,
      expiryDate: null, 
      month
    });

    setSavedGroceries(prev => [...prev, res.data]);
  };

  const updateExpiry = async () => {
    if (!expiryDate) return alert("Select expiry date");

    const res = await axios.post("http://localhost:5000/api/groceries", {
      name: item.name,
      quantity,
      expiryDate,
      month
    });

    setSavedGroceries(prev =>
      prev.map(p => (p._id === res.data._id ? res.data : p))
    );
  };

  
  const deleteData = async () => {
    if (savedItem) {
      await axios.delete(
        `http://localhost:5000/api/groceries/${savedItem._id}`
      );
      setSavedGroceries(prev =>
        prev.filter(p => p._id !== savedItem._id)
      );
    }
    setQuantity("");
    setExpiryDate("");
  };


  let message = "";
  let type = "";

  if (expiryDate) {
  const status = checkExpiryStatus(expiryDate);

  if (status === "EXPIRED") {
    message = "❌ This item has already expired";
    type = "expired";
  } else if (status === "EXPIRES_TODAY") {
    message = "🔥 This item expires TODAY!";
    type = "danger";
  } else if (status === "5_DAYS_LEFT") {
    message = "⏰ Only 5 days left — use soon!";
    type = "danger";
  } else if (status === "10_DAYS_LEFT") {
    message = "⚠️ Expiry in 10 days — plan usage";
    type = "warning";
  }
}


  return (
    <div className="card">
      <div className="card-header">
        <h3>{item.name}</h3>
        <button className="delete-btn" onClick={deleteData}>
          Delete
        </button>
      </div>

      
      <input
        type="text"
        value={quantity}
        onChange={e => setQuantity(e.target.value)}
        placeholder="Ex: 5 kg"
      />

      {/* Add button – FIRST STEP */}
      {!savedItem && (
        <button onClick={addItem}>Add</button>
      )}

      {/* Expiry date – SECOND STEP */}
      {savedItem && (
        <>
          <input
            type="date"
            value={expiryDate}
            onChange={e => setExpiryDate(e.target.value)}
          />
          <button onClick={updateExpiry}>Update Expiry</button>
        </>
      )}

      <Notification message={message} type={type} />
    </div>
  );
};

export default GroceryCard;
