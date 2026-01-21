import "./App.css";

import AP1 from "./assets/AP1.png";
import AP2 from "./assets/AP2.png";
import AP3 from "./assets/AP3.png";
import AP4 from "./assets/AP4.png";
import AP5 from "./assets/AP5.png";
import AP6 from "./assets/AP6.png";
import AP7 from "./assets/AP7.png";

function App() {
  const watches = [
    { id: 1, img: AP1, name: "Luxury Watch One" },
    { id: 2, img: AP2, name: "Luxury Watch Two" },
    { id: 3, img: AP3, name: "Luxury Watch Three" },
    { id: 4, img: AP4, name: "Luxury Watch Four" },
    { id: 5, img: AP5, name: "Luxury Watch Five" },
    { id: 6, img: AP6, name: "Luxury Watch Six" },
    { id: 7, img: AP7, name: "Luxury Watch Seven" },
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Header */}
      <header
        style={{
          padding: "20px",
          textAlign: "center",
          backgroundColor: "#111",
          color: "#fff",
        }}
      >
        <h1>Watch Collection</h1>
        <p>watches to buy</p>
      </header>

      {/* Watches Section */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          padding: "30px",
        }}
      >
        {watches.map((watch) => (
          <div
            key={watch.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              textAlign: "center",
            }}
          >
            <img
              src={watch.img}
              alt={watch.name}
              style={{ width: "100%", height: "200px", objectFit: "contain" }}
            />
            <h3 style={{ marginTop: "10px" }}>{watch.name}</h3>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "15px",
          backgroundColor: "#f2f2f2",
        }}
      >
        <p>© 2026 Watch Demo Project</p>
      </footer>
    </div>
  );
}

export default App;
