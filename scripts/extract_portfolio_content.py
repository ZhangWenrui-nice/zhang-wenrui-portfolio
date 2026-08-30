from pathlib import Path
import json
import pdfplumber
from docx import Document

ROOT = Path(r"C:\Users\lenovo\Desktop")
SOURCES = {
    "resume": ROOT / "秋招投递" / "基本材料" / "简历-张纹瑞 - 中文版（最新）.pdf",
    "fudian": ROOT / "秋招投递" / "张纹瑞组诊断报告-富滇银行信用风险评估及管理对策研究.docx",
    "didi": ROOT / "秋招投递" / "滴滴平台的双边市场机制、竞争策略与反垄断分析.docx",
    "cvte": ROOT / "秋招投递" / "宸展光电深度报告20241209.docx",
    "mcm": ROOT / "秋招投递" / "美赛论文.pdf",
    "industrial": ROOT / "秋招投递" / "4.7版-工业先锋队-东北老旧工业厂房的改造路径探究（匿）.docx",
    "llm_bias": ROOT / "秋招投递" / "课程论文-25210680198-张纹瑞-大语言模型在招聘评价中的偏见识别与治理.pdf",
    "wuwei": ROOT / "2026.3.18同济咨询实习" / "第十六周" / "20260707-KY-无为环城河片区城市更新综合提升项目（一期）.docx",
}


def read_pdf(path: Path):
    with pdfplumber.open(path) as pdf:
        return {
            "pages": len(pdf.pages),
            "text": "\n\n".join((page.extract_text() or "") for page in pdf.pages),
        }


def read_docx(path: Path):
    doc = Document(path)
    paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
    tables = []
    for table in doc.tables:
        rows = []
        for row in table.rows:
            rows.append([cell.text.strip() for cell in row.cells])
        tables.append(rows)
    return {"paragraphs": paragraphs, "tables": tables}


result = {
    "resume": read_pdf(SOURCES["resume"]),
    "documents": {key: read_docx(path) for key, path in SOURCES.items() if path.suffix.lower() == ".docx"},
    "pdfs": {key: read_pdf(path) for key, path in SOURCES.items() if key != "resume" and path.suffix.lower() == ".pdf"},
}
Path("work").mkdir(exist_ok=True)
Path("work/portfolio_content.json").write_text(
    json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8"
)
print(json.dumps({
    "resume_pages": result["resume"]["pages"],
    "resume_chars": len(result["resume"]["text"]),
    "documents": {k: {"paragraphs": len(v["paragraphs"]), "tables": len(v["tables"])} for k, v in result["documents"].items()},
    "pdfs": {k: {"pages": v["pages"], "chars": len(v["text"])} for k, v in result["pdfs"].items()},
}, ensure_ascii=False, indent=2))
