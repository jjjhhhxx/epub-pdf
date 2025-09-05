from ebooklib import epub, ITEM_DOCUMENT
from bs4 import BeautifulSoup
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

def epub_to_pdf(epub_path, pdf_path):
    """
    将 EPUB 文件转换为 PDF 文件（支持中文）
    
    epub_path: EPUB 文件路径
    pdf_path: 输出 PDF 文件路径
    """
    # 注册中文字体（Windows 系统示例使用宋体）
    # macOS 可以改为 'STSong-Light'
    font_path = 'C:/Windows/Fonts/simsun.ttc'  # 修改为你系统上的中文字体路径
    if not os.path.exists(font_path):
        print(f"中文字体文件不存在，请检查路径: {font_path}")
        return
    pdfmetrics.registerFont(TTFont('SimSun', font_path))
    font_name = 'SimSun'

    # 1. 读取 epub
    try:
        book = epub.read_epub(epub_path)
    except FileNotFoundError:
        print(f"错误：未找到文件 {epub_path}")
        return
    except Exception as e:
        print(f"读取 EPUB 出错: {e}")
        return
    
    # 2. 收集章节文本
    text_content = []
    for item in book.get_items():
        if item.get_type() == ITEM_DOCUMENT:
            soup = BeautifulSoup(item.get_content(), 'html.parser')
            text = soup.get_text()
            if text.strip():
                text_content.append(text.strip())
    
    if not text_content:
        print("EPUB 文件中没有可读取的文本内容")
        return

    # 3. 生成 PDF
    c = canvas.Canvas(pdf_path, pagesize=letter)
    c.setFont(font_name, 12)  # 设置中文字体和字号
    width, height = letter
    margin = 50
    y = height - margin
    line_height = 18
    max_line_chars = 50  # 每行最多字符数（中文通常每行少一些）

    for chapter in text_content:
        for line in chapter.split('\n'):
            line = line.strip()
            if not line:
                continue
            while len(line) > 0:
                if y < margin:
                    c.showPage()
                    c.setFont(font_name, 12)  # 翻页后重新设置字体
                    y = height - margin
                chunk = line[:max_line_chars]
                c.drawString(margin, y, chunk)
                line = line[max_line_chars:]
                y -= line_height

    c.save()
    print(f"转换完成！PDF 已保存到: {pdf_path}")

# 使用示例
epub_to_pdf('文明之光+-+吴军.epub', 'example.pdf')
