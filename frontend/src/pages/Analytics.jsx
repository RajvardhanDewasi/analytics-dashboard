import { saveAs } from "file-saver";
import { useEffect, useState } from "react";
import API from "../services/api";

function Analytics() {
  const [analytics, setAnalytics] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    month: "",
    revenue: "",
    users: "",
    activeUsers: "",
  });

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/analytics");
      setAnalytics(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addAnalytics = async (e) => {
    e.preventDefault();

    try {
      await API.post("/analytics", form);

      setForm({
        month: "",
        revenue: "",
        users: "",
        activeUsers: "",
      });

      fetchAnalytics();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteAnalytics = async (id) => {
    try {
      await API.delete(`/analytics/${id}`);
      fetchAnalytics();
    } catch (err) {
      console.error(err);
    }
  };

  const editAnalytics = async (item) => {
    const revenue = prompt(
      "Enter new revenue",
      item.revenue
    );

    if (!revenue) return;

    try {
      await API.put(`/analytics/${item._id}`, {
        ...item,
        revenue: Number(revenue),
      });

      fetchAnalytics();
    } catch (err) {
      console.error(err);
    }
  };

  const exportCSV = () => {
    const csvRows = [
      ["Month", "Revenue", "Users", "Active Users"],
    ];

    analytics.forEach((item) => {
      csvRows.push([
        item.month,
        item.revenue,
        item.users,
        item.activeUsers,
      ]);
    });

    const csvContent = csvRows
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    saveAs(blob, "analytics-report.csv");
  };

  return (
    <div
      style={{
        padding: "30px",
        color: "white",
        background: "#0f172a",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Analytics Management
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={exportCSV}
          style={{
            padding: "10px 20px",
            background: "#10b981",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Export CSV
        </button>
      </div>

      {role === "Admin" && (
        <form
          onSubmit={addAnalytics}
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "20px",
          }}
        >
          <input
            placeholder="Month"
            value={form.month}
            onChange={(e) =>
              setForm({
                ...form,
                month: e.target.value,
              })
            }
          />

          <input
            placeholder="Revenue"
            value={form.revenue}
            onChange={(e) =>
              setForm({
                ...form,
                revenue: e.target.value,
              })
            }
          />

          <input
            placeholder="Users"
            value={form.users}
            onChange={(e) =>
              setForm({
                ...form,
                users: e.target.value,
              })
            }
          />

          <input
            placeholder="Active Users"
            value={form.activeUsers}
            onChange={(e) =>
              setForm({
                ...form,
                activeUsers: e.target.value,
              })
            }
          />

          <button type="submit">
            Add Analytics
          </button>
        </form>
      )}

      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search Month..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            padding: "10px",
            width: "300px",
          }}
        />
      </div>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          background: "white",
          color: "black",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Month</th>
            <th>Revenue</th>
            <th>Users</th>
            <th>Active Users</th>

            {role === "Admin" && (
              <th>Action</th>
            )}
          </tr>
        </thead>

        <tbody>
          {analytics
            .filter((item) =>
              item.month
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((item) => (
              <tr key={item._id}>
                <td>{item.month}</td>
                <td>₹{item.revenue}</td>
                <td>{item.users}</td>
                <td>{item.activeUsers}</td>

                {role === "Admin" && (
                  <td>
                    <button
                      onClick={() =>
                        editAnalytics(item)
                      }
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteAnalytics(item._id)
                      }
                      style={{
                        marginLeft: "10px",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Analytics;