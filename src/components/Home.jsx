import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);

  const handleGet = async () => {
    try {
      const resp = await axios.get("https://justin-backend.onrender.com/items");
      setData(resp.data);
      setMsg(null);
    } catch (e) {
      console.log(e);
      setMsg("Failed to load items");
    }
  };

  useEffect(() => {
    handleGet();
  }, []);

  return (
    <>
      <h1>Inventory Items</h1>
      {data ? (
        data.length > 0 ? (
          data.map((d) => (
            <h2 key={d.id}>
              ID: {d.id} — {d.itemName} — Qty: {d.quantity} — Price: ₹{d.price}
            </h2>
          ))
        ) : (
          <h2>No items in inventory</h2>
        )
      ) : (
        <h2>Loading...</h2>
      )}

      {msg && <p>{msg}</p>}
    </>
  );
}

export default Home;
