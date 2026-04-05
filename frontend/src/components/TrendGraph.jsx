import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Legend,
  } from "recharts";
  
  function TrendGraph({ data }) {
    if (!data) return null;
  
    // 🔥 DYNAMIC DATA (IMPORTANT FIX)
    const chartData = data.graphData;
  
    return (
      <div style={styles.container}>
        <h3 style={styles.title}>📊 Career Growth Insights</h3>
  
        <div style={styles.chartBox}>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" />
  
              <XAxis stroke="#94a3b8" dataKey="name" />
              <YAxis stroke="#94a3b8" />
  
              <Tooltip
                contentStyle={{
                  background: "#020617",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
  
              <Legend />
  
              {/* 🔵 Growth */}
              <Line
                type="monotone"
                dataKey="growth"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
  
              {/* 🟢 Salary */}
              <Line
                type="monotone"
                dataKey="salary"
                stroke="#22c55e"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
  
              {/* 🔴 Jobs */}
              <Line
                type="monotone"
                dataKey="jobs"
                stroke="#ef4444"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }
  
  const styles = {
    container: {
      marginTop: "30px",
      color: "white",
    },
  
    title: {
      marginBottom: "15px",
      fontSize: "20px",
      fontWeight: "bold",
    },
  
    chartBox: {
      background: "linear-gradient(145deg, #020617, #0f172a)",
      padding: "25px",
      borderRadius: "15px",
      border: "1px solid rgba(255,255,255,0.08)",
      boxShadow: "0 0 25px rgba(0,0,0,0.6)",
    },
  };
  
  export default TrendGraph;