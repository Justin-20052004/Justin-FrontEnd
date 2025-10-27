import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [item, setItem] = useState({
    id: "",
    itemName: "",
    quantity: "",
    price: ""
  });
  const [msg, setMsg] = useState(null);

  const handlePut = async () => {
    try {
      const payload = {};
      if (item.itemName) payload.itemName = item.itemName;
      if (item.quantity) payload.quantity = Number(item.quantity);
      if (item.price) payload.price = Number(item.price);

      const resp = await axios.put(`https://justin-backend.onrender.com/items/${item.id}`, payload);
      setMsg(resp.data.msg || "Item updated");
    } catch (e) {
      console.log(e);
      setMsg(e.response?.data?.msg || e.message);
    }
  };

  return (
    <>
      <h1>Update an Item</h1>

      <input
        type="text"
        value={item.id}
        onChange={(e) => setItem({ ...item, id: e.target.value })}
        placeholder="Item ID"
      />
      <input
        type="text"
        value={item.itemName}
        onChange={(e) => setItem({ ...item, itemName: e.target.value })}
        placeholder="New Item Name (optional)"
      />
      <input
        type="text"
        value={item.quantity}
        onChange={(e) => setItem({ ...item, quantity: e.target.value })}
        placeholder="New Quantity (optional)"
      />
      <input
        type="text"
        value={item.price}
        onChange={(e) => setItem({ ...item, price: e.target.value })}
        placeholder="New Price (optional)"
      />

      <button onClick={handlePut}>Update</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Update;
