from fastapi import FastAPI, UploadFile, File
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
from epub_to_pdf_module import epub_to_pdf  # 你之前写的函数保存为 epub_to_pdf_module.py

# ---------------------- 初始化 ----------------------
app = FastAPI()

# CORS 跨域设置
origins = [
    "http://localhost:5500",   # 前端开发地址
    "http://127.0.0.1:5500",   # 前端开发地址
    "*"                         # 所有源都允许（开发环境可用，生产环境不推荐）
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 文件夹准备
UPLOAD_DIR = "uploads"
OUTPUT_DIR = "pdfs"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)

# ---------------------- 路由 ----------------------
@app.post("/convert")
async def convert_epub_to_pdf(file: UploadFile = File(...)):
    # 保存上传的 EPUB 文件
    epub_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(epub_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    # 生成 PDF 文件路径
    pdf_filename = file.filename.rsplit(".", 1)[0] + ".pdf"
    pdf_path = os.path.join(OUTPUT_DIR, pdf_filename)

    # 调用转换函数
    epub_to_pdf(epub_path, pdf_path)

    # 返回生成的 PDF 文件
    return FileResponse(pdf_path, filename=pdf_filename, media_type="application/pdf")

# ---------------------- 运行提示 ----------------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
