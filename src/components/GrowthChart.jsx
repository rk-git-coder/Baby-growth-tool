import React, { useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import html2canvas from "html2canvas";

function GrowthChart({ data }) {
  const chartRef = useRef(null);

  const handleDownload = async () => {
    const canvas = await html2canvas(chartRef.current);
    const link = document.createElement("a");
    link.download = "growth-chart.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="chart-container" ref={chartRef}>
      <h2>Growth Chart</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="weight" stroke="#8884d8" name="Weight (kg)" />
          <Line type="monotone" dataKey="height" stroke="#82ca9d" name="Height (cm)" />
        </LineChart>
      </ResponsiveContainer>
      {data.length > 0 && (
        <button className="download-btn" onClick={handleDownload}>
          Download Chart
        </button>
      )}
    </div>
  );
}

export default GrowthChart;
