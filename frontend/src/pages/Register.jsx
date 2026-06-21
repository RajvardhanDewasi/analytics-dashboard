import { useState } from "react";
import { registerUser } from "../services/auth";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Analyst",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(form);

      alert("User Registered");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6f9",
      }}
    >
      <div
        style={{
          width: "450px",
          padding: "40px",
          background: "white",
          borderRadius: "15px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center" }}>
          Create Account
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Name"
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
            }}
          />

          <input
            placeholder="Email"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
            }}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
            }}
          />

          <select
            onChange={(e) =>
              setForm({
                ...form,
                role: e.target.value,
              })
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
            }}
          >
            <option>Analyst</option>
            <option>Admin</option>
          </select>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "20px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "8px",
            }}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;