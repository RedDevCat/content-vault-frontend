"use client";
import { DashboardHeader } from "@/components/dashboard-header"
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Line,
  Bar,
  Doughnut,
} from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

type DataPoint = { label: string; value: number };

export default function AnalyticsPage() {
  const [lineData, setLineData] = useState<DataPoint[]>([]);
  const [barData, setBarData] = useState<DataPoint[]>([]);
  const [pieData, setPieData] = useState<DataPoint[]>([]);

  useEffect(() => {
    // Mock or fetch real data
    setLineData([
      { label: "Jan", value: 50 },
      { label: "Feb", value: 75 },
      { label: "Mar", value: 100 },
      { label: "Apr", value: 125 },
      { label: "May", value: 90 },
    ]);

    setBarData([
      { label: "Product A", value: 120 },
      { label: "Product B", value: 200 },
      { label: "Product C", value: 150 },
    ]);

    setPieData([
      { label: "Chrome", value: 65 },
      { label: "Firefox", value: 20 },
      { label: "Safari", value: 10 },
      { label: "Other", value: 5 },
    ]);
  }, []);

  const lineChartData = {
    labels: lineData.map((d) => d.label),
    datasets: [
      {
        label: "Users Over Time",
        data: lineData.map((d) => d.value),
        borderColor: "#4F46E5", // Tailwind indigo-600
        backgroundColor: "rgba(79,70,229,0.1)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const barChartData = {
    labels: barData.map((d) => d.label),
    datasets: [
      {
        label: "Sales by Product",
        data: barData.map((d) => d.value),
        backgroundColor: barData.map((_, i) => `rgba(59,130,246,${0.6 + i * 0.1})`), // Tailwind blue-500
        borderColor: barData.map((_, i) => `rgba(59,130,246,1)`),
        borderWidth: 1,
      },
    ],
  };

  const pieChartData = {
    labels: pieData.map((d) => d.label),
    datasets: [
      {
        label: "Browser Usage",
        data: pieData.map((d) => d.value),
        backgroundColor: [
          "#3B82F6", // blue-500
          "#10B981", // green-500
          "#F59E0B", // amber-500
          "#EF4444", // red-500
        ],
        borderColor: ["#FFFFFF"],
        borderWidth: 1,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false as const,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        font: { size: 16 },
      },
    },
    scales: {
      x: {
        ticks: { autoSkip: true, maxTicksLimit: 6 },
      },
      y: {
        beginAtZero: true as const,
      },
    },
  };

  return (
    <div className="flex flex-col">
    <DashboardHeader title="Analytics" description="Manage your profile analytics" />
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white rounded-lg shadow p-4 h-64 sm:h-80">
          <h2 className="text-lg font-semibold mb-2">Users Over Time</h2>
          <div className="h-full w-full">
            <Line data={lineChartData} options={{ ...commonOptions, plugins: { ...commonOptions.plugins, title: { text: "Users Over Time" } } }} />
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow p-4 h-64 sm:h-80">
          <h2 className="text-lg font-semibold mb-2">Sales by Product</h2>
          <div className="h-full w-full">
            <Bar data={barChartData} options={{ ...commonOptions, plugins: { ...commonOptions.plugins, title: { text: "Sales by Product" } } }} />
          </div>
        </div>

        {/* Pie/Doughnut Chart */}
        <div className="bg-white rounded-lg shadow p-4 h-64 sm:h-80">
          <h2 className="text-lg font-semibold mb-2">Browser Usage</h2>
          <div className="h-full w-full">
            <Doughnut data={pieChartData} options={{ ...commonOptions, plugins: { ...commonOptions.plugins, title: { text: "Browser Usage" } } }} />
          </div>
        </div>

        {/* Mixed Chart: bar + line */}
        <div className="bg-white rounded-lg shadow p-4 h-64 sm:h-80">
          <h2 className="text-lg font-semibold mb-2">Mixed: Sales + Trend</h2>
          <div className="h-full w-full">
            <Bar
              data={{
                labels: lineData.map((d) => d.label),
                datasets: [
                  {
                    type: "bar" as const,
                    label: "Monthly Sales",
                    data: lineData.map((d) => d.value),
                    backgroundColor: "rgba(37,99,235,0.6)",
                    borderColor: "rgba(37,99,235,1)",
                    borderWidth: 1,
                  },
                  {
                    type: "line" as const,
                    label: "Trend",
                    data: lineData.map(d => d.value * 0.9), // mock trend
                    borderColor: "#FBBF24", // amber-400
                    backgroundColor: "rgba(251,191,36,0.1)",
                    fill: false,
                    borderWidth: 2,
                    tension: 0.4,
                  },
                ] as any, // Cast to any to allow mixed chart types
              }}
              options={{
                ...commonOptions,
                plugins: {
                  ...commonOptions.plugins,
                  title: { text: "Monthly Sales vs Trend" },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
