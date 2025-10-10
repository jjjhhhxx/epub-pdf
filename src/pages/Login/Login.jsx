import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 用于登录后跳转

function Login() {
  // 管理表单状态
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState(""); // 错误提示
  const navigate = useNavigate();

  // 处理输入变化
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 处理登录逻辑
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // 简单验证
    if (!formData.username || !formData.password) {
      setError("请输入用户名和密码");
      return;
    }

    try {
      // 调用登录接口（替换为你的后端 API）
      const response = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("用户名或密码错误");
      }

      // 登录成功：存储 token 并跳转到首页
      const data = await response.json();
      localStorage.setItem("token", data.token); // 保存令牌
      navigate("/"); // 跳转到首页（需配置路由）
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={loginContainer}>
      <h2>登录</h2>
      {error && <div style={errorStyle}>{error}</div>}
      <form onSubmit={handleLogin} style={formStyle}>
        <div style={formGroup}>
          <label>用户名</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div style={formGroup}>
          <label>密码</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <button type="submit" style={buttonStyle}>
          登录
        </button>
      </form>
    </div>
  );
}

// 样式定义
const loginContainer = {
  maxWidth: "300px",
  margin: "50px auto",
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "8px"
};
const formStyle = { display: "flex", flexDirection: "column", gap: "15px" };
const formGroup = { display: "flex", flexDirection: "column", gap: "5px" };
const inputStyle = { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" };
const buttonStyle = {
  padding: "10px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer"
};
const errorStyle = { color: "red", marginBottom: "10px" };

export default Login;