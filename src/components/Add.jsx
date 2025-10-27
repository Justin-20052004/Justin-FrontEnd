import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [item, setItem] = useState({
    id: "",
    itemName: "",
    quantity: "",
    price: ""
  });
  const [msg, setMsg] = useState(null);

  const handlePost = async () => {
    try {
      const payload = {
        id: Number(item.id),
        itemName: item.itemName,
        quantity: Number(item.quantity),
        price: Number(item.price)
      };
      const resp = await axios.post("https://justin-backend.onrender.com/items", payload);
      setMsg(resp.data.msg || "Item added");
    } catch (e) {
      console.log(e);
      setMsg(e.response?.data?.msg || e.message);
    }
  };

  return (
    <>
      <h1>Add New Item</h1>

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
        placeholder="Item Name"
      />
      <input
        type="text"
        value={item.quantity}
        onChange={(e) => setItem({ ...item, quantity: e.target.value })}
        placeholder="Quantity"
      />
      <input
        type="text"
        value={item.price}
        onChange={(e) => setItem({ ...item, price: e.target.value })}
        placeholder="Price"
      />

      <button onClick={handlePost}>Add</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Add;
