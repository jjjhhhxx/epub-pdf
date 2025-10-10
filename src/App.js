import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.name.endsWith(".epub")) {
      setFile(selectedFile);
      setMessage({ type: "success", text: `已选择: ${selectedFile.name}` });
    } else {
      setFile(null);
      setMessage({ type: "error", text: "请上传 .epub 文件" });
    }
  };

  const uploadFile = async () => {
    if (!file) {
      setMessage({ type: "error", text: "请选择一个 EPUB 文件" });
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:8001/convert", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`服务器错误: ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name.replace(/\.epub$/i, ".pdf");
      document.body.appendChild(a);
      a.click();
      a.remove();

      setMessage({ type: "success", text: "✅ PDF 已生成并下载！" });
    } catch (err) {
      console.error("❌ 上传失败:", err);
      setMessage({ type: "error", text: "转换失败: " + err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>📘 EPUB 转 PDF</h1>
        <p>选择一个 .epub 文件，我们将为你转换为 PDF 格式</p>

        {/* 文件选择区域 */}
        <div className="file-input-wrapper">
          <input
            id="file-input"
            type="file"
            accept=".epub"
            onChange={handleFileChange}
            className="hidden-input"
          />
          <label htmlFor="file-input" className="file-label">
            {file ? "✅ 文件已选择" : "📁 选择 EPUB 文件"}
          </label>
          {file && <span className="file-name">{file.name}</span>}
        </div>

        {/* 消息提示 */}
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        {/* 转换按钮 */}
        <button
          onClick={uploadFile}
          disabled={loading || !file}
          className={`submit-btn ${loading ? "loading" : ""}`}
        >
          {loading ? (
            <>
              <span className="spinner"></span> 正在转换...
            </>
          ) : (
            "🚀 上传并转换"
          )}
        </button>
      </div>
    </div>
  );
}

export default App;

// ========== 样式 ==========
const style = `
  .app-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, #f5f7fa 0%, #e4edf9 100%);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    padding: 20px;
  }

  .card {
    background: white;
    padding: 32px;
    border-radius: 16px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 500px;
    text-align: center;
  }

  .card h1 {
    margin-top: 0;
    color: #2c3e50;
  }

  .card p {
    color: #7f8c8d;
    margin-bottom: 24px;
  }

  .file-input-wrapper {
    margin: 20px 0;
  }

  .hidden-input {
    display: none;
  }

  .file-label {
    display: inline-block;
    padding: 12px 24px;
    background: #3498db;
    color: white;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.3s;
  }

  .file-label:hover {
    background: #2980b9;
  }

  .file-name {
    display: block;
    margin-top: 8px;
    font-size: 14px;
    color: #27ae60;
    word-break: break-all;
  }

  .message {
    margin: 16px 0;
    padding: 10px;
    border-radius: 6px;
    font-weight: 500;
  }

  .message.success {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  }

  .message.error {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }

  .submit-btn {
    padding: 12px 32px;
    font-size: 16px;
    background: #2ecc71;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.3s, opacity 0.3s;
  }

  .submit-btn:hover:not(:disabled) {
    background: #27ae60;
  }

  .submit-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid #fff;
    border-bottom-color: transparent;
    border-radius: 50%;
    animation: rotate 1s linear infinite;
    margin-right: 8px;
    vertical-align: middle;
  }

  @keyframes rotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @media (max-width: 600px) {
    .card {
      padding: 24px;
    }
  }
`;

// 动态插入样式（简单方式，实际项目建议用 CSS 文件）
if (!document.getElementById("app-style")) {
  const styleTag = document.createElement("style");
  styleTag.id = "app-style";
  styleTag.textContent = style;
  document.head.appendChild(styleTag);
}