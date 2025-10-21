import React, { useState, useEffect } from "react";

export default function LoginFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchData() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const result = await response.json();
      setData(result.slice(0, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={styles.container}>
      <h2>React API Call Example</h2>

      {loading && <div style={styles.loading}>Loading data...</div>}
      {error && <div style={styles.error}>Error: {error}</div>}

      {!loading && !error && (
        <div style={styles.cardContainer}>
          {data.map((item) => (
            <div key={item.id} style={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      )}

      <button onClick={fetchData} style={styles.btn}>Reload Data</button>
    </div>
  );
}

const styles = {
  container: { maxWidth: 800, margin: "40px auto", fontFamily: "Arial", textAlign: "center" },
  cardContainer: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16, marginTop: 20 },
  card: { border: "1px solid #ccc", borderRadius: 8, padding: 16, background: "#f9f9f9", textAlign: "left" },
  loading: { color: "#0369a1", fontSize: 18 },
  error: { color: "#b91c1c", fontWeight: 600 },
  btn: { marginTop: 20, padding: "10px 16px", borderRadius: 6, border: "none", background: "#0369a1", color: "white", cursor: "pointer" },
};
