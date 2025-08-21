import React, { useState } from "react";
import GrowthChart from "./components/GrowthChart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [growthData, setGrowthData] = useState([]);
  const [month, setMonth] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const handleAddData = () => {
    if (month && weight && height) {
      const newEntry = {
        month,
        weight: parseFloat(weight),
        height: parseFloat(height),
      };
      setGrowthData([...growthData, newEntry]);
      setMonth("");
      setWeight("");
      setHeight("");
    }
  };

  return (
    <div className="App">
      <Navbar />
      <h1>📈 Baby Growth Tracker</h1>
      <div className="form">
        <input
          type="text"
          placeholder="Month (e.g. Jan)"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <button onClick={handleAddData}>Add Data</button>
      </div>
      <GrowthChart data={growthData} />
      <Footer />
    </div>
  );
}

export default App;
