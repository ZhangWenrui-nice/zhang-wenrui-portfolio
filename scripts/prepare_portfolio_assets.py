from pathlib import Path
from shutil import copy2
from PIL import Image, ImageOps

workspace = Path.cwd()
public = workspace / "public"
(public / "files").mkdir(parents=True, exist_ok=True)
(public / "awards").mkdir(parents=True, exist_ok=True)

downloads = {
    Path(r"C:\Users\lenovo\Desktop\秋招投递\基本材料\简历-张纹瑞 - 中文版（最新）.pdf"): "resume-zhang-wenrui.pdf",
    Path(r"C:\Users\lenovo\Desktop\秋招投递\张纹瑞组诊断报告-富滇银行信用风险评估及管理对策研究.docx"): "fudian-bank-credit-risk.docx",
    Path(r"C:\Users\lenovo\Desktop\秋招投递\滴滴平台的双边市场机制、竞争策略与反垄断分析.docx"): "didi-platform-economics.docx",
    Path(r"C:\Users\lenovo\Desktop\秋招投递\宸展光电深度报告20241209.docx"): "cvte-equity-research.docx",
}
for src, filename in downloads.items():
    copy2(src, public / "files" / filename)

awards = {
    Path(r"C:\Users\lenovo\Desktop\本科\奖学金\2023年\国家奖学金.JPG"): "national-scholarship.webp",
    Path(r"C:\Users\lenovo\Desktop\本科\比赛证书\美赛M奖.png"): "mcm-meritorious.webp",
    Path(r"C:\Users\lenovo\Desktop\本科\比赛证书\CMAU市场策划大赛国家二等奖新.png"): "cmau-national-second.webp",
    Path(r"C:\Users\lenovo\Desktop\本科\比赛证书\iCAN大学生创新创业大赛国家三等奖.JPG"): "ican-national-third.webp",
    Path(r"C:\Users\lenovo\Desktop\本科\比赛证书\数学竞赛国家二等奖.JPG"): "math-national-second.webp",
    Path(r"C:\Users\lenovo\Desktop\本科\比赛证书\统计建模大赛省一等奖.png"): "statistics-provincial-first.webp",
    Path(r"C:\Users\lenovo\Desktop\本科\比赛证书\互联网+省金.png"): "internet-plus-gold.webp",
    Path(r"C:\Users\lenovo\Desktop\本科\比赛证书\正大杯国三.jpg"): "zhengda-national-third.webp",
}

for src, filename in awards.items():
    with Image.open(src) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((1400, 1000), Image.Resampling.LANCZOS)
        image.save(public / "awards" / filename, "WEBP", quality=82, method=6)

print(f"Prepared {len(downloads)} downloads and {len(awards)} award images")
