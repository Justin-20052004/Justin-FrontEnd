import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [item, setItem] = useState({ id: "" });
  const [msg, setMsg] = useState(null);

  const handleDelete = async () => {
    try {
      const resp = await axios.delete(`https://justin-backend.onrender.com/items/${item.id}`);
      setMsg(resp.data.msg || "Item deleted");
    } catch (e) {
      console.log(e);
      setMsg(e.response?.data?.msg || e.message);
    }
  };

  return (
    <>
      <h1>Delete Item</h1>

      <input
        type="text"
        value={item.id}
        onChange={(e) => setItem({ ...item, id: e.target.value })}
        placeholder="Item ID"
      />

      <button onClick={handleDelete}>Delete</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Delete;
