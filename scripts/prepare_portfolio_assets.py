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
    Path(r"C:\Users\lenovo\Desktop\秋招投递\美赛论文.pdf"): "mcm-paper.pdf",
    Path(r"C:\Users\lenovo\Desktop\秋招投递\4.7版-工业先锋队-东北老旧工业厂房的改造路径探究（匿）.docx"): "industrial-heritage-renewal.docx",
    Path(r"C:\Users\lenovo\Desktop\秋招投递\课程论文-25210680198-张纹瑞-大语言模型在招聘评价中的偏见识别与治理.pdf"): "llm-recruitment-bias.pdf",
    Path(r"C:\Users\lenovo\Desktop\2026.3.18同济咨询实习\第十六周\20260707-KY-无为环城河片区城市更新综合提升项目（一期）.docx"): "wuwei-urban-renewal.docx",
}
for src, filename in downloads.items():
    destination = public / "files" / filename
    if not destination.exists():
        copy2(src, destination)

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

portrait = Path(r"C:\Users\lenovo\Desktop\微信图片_20260830160607_629_151.jpg")
with Image.open(portrait) as image:
    image = ImageOps.exif_transpose(image).convert("RGB")
    image.thumbnail((1800, 2400), Image.Resampling.LANCZOS)
    image.save(public / "portrait.webp", "WEBP", quality=86, method=6)

print(f"Prepared {len(downloads)} downloads, {len(awards)} award images and portrait")
