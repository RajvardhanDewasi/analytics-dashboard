import { useEffect, useState } from "react";
import API from "../services/api";
import RevenueChart from "../components/RevenueChart";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const [analytics, setAnalytics] = useState([]);

  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await API.get("/analytics");
        setAnalytics(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAnalytics();
  }, []);

  const totalRevenue = analytics.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const totalUsers = analytics.reduce(
    (sum, item) => sum + item.users,
    0
  );

  const activeUsers = analytics.reduce(
    (sum, item) => sum + item.activeUsers,
    0
  );

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#0f172a",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <div>
            <h1 style={{ color: "white", margin: 0 }}>
              Analytics Dashboard
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "10px",
              }}
            >
              Welcome, {name} ({role})
            </p>
          </div>

          <button
            onClick={logout}
            style={{
              padding: "10px 20px",
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              color: "white",
              padding: "20px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h3>Total Revenue</h3>
            <h2>₹{totalRevenue}</h2>
          </div>

          <div
            style={{
              background: "#1e293b",
              color: "white",
              padding: "20px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h3>Total Users</h3>
            <h2>{totalUsers}</h2>
          </div>

          <div
            style={{
              background: "#1e293b",
              color: "white",
              padding: "20px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h3>Active Users</h3>
            <h2>{activeUsers}</h2>
          </div>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h2
            style={{
              color: "white",
              marginBottom: "20px",
            }}
          >
            Revenue Analytics
          </h2>

          <RevenueChart data={analytics} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;