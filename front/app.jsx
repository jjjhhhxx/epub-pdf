// src/App.jsx
import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("请选择一个 EPUB 文件");
      return;
    }

    setStatus("正在上传...");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/convert", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`服务器返回 ${response.status}: ${errText}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name.replace(/\.epub$/i, ".pdf");
      document.body.appendChild(a);
      a.click();
      a.remove();

      setStatus("PDF 已生成并下载！");
    } catch (err) {
      console.error(err);
      setStatus("上传或转换失败: " + err.message);
      alert("上传或转换失败: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>EPUB 转 PDF</h1>
      <input type="file" accept=".epub" onChange={handleFileChange} />
      <button onClick={handleUpload} style={{ marginLeft: "10px" }}>
        上传并转换
      </button>
      <div style={{ marginTop: "20px", color: "blue" }}>{status}</div>
    </div>
  );
}

export default App;
