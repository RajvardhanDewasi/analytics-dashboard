import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        background: "#111827",
        color: "white",
        minHeight: "100vh",
        padding: "30px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        Analytics App
      </h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
        }}
      >
        <li style={{ marginBottom: "20px" }}>
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/analytics"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Analytics
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;