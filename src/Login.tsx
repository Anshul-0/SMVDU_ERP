import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface LoginResponse {
  status: string;
  token: string;
  user: {
    email: string;
    role: "admin" | "faculty" | "student" | "newuser";
  };
}

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("http://localhost:2021/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });console.log(res)
    ;

    const data: LoginResponse = await res.json();

    if (data.status === "success") {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "admin") {
        navigate("/admin-dashboard");
      } else if (data.user.role === "faculty") {
        navigate("/faculty-dashboard");
      } else if (data.user.role === "student") {
        navigate("/student-dashboard");
      } else if (data.user.role === "newuser") {
        navigate("/new-registration");
      }
    } else {
      alert("Login failed");
    }
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#f5f5f5",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "20px",
          background: "#fff",
          border: "2px solid black",
          fontSize: "20px",
          width: "400px",
          borderRadius: "10px",
        }}
      >
        <h2>Login Page</h2>
        <input
          type="email"
          placeholder="*******@smvdu.ac.in"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginBottom: "10px", fontSize: "15px", height: "30px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginBottom: "10px", fontSize: "15px", height: "30px" }}
        />
        <div style={{ marginBottom: "15px" }}>
          <Link to="/new-registration">New Registration</Link>
        </div>
        <button
          type="submit"
          style={{
            fontSize: "18px",
            height: "40px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}
