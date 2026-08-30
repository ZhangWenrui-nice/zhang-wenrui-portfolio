from pathlib import Path
import json
import subprocess

from PIL import Image, ImageOps, ImageDraw
from pypdf import PdfReader

ROOT = Path.cwd()
OUT = ROOT / "tmp" / "pdfs"
OUT.mkdir(parents=True, exist_ok=True)
PDFTOPPM = Path(r"C:\Users\lenovo\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\poppler\Library\bin\pdftoppm.exe")

pdfs = [
    ROOT / "public/files/wuwei-urban-renewal.pdf",
    ROOT / "public/files/didi-platform-economics.pdf",
    ROOT / "public/files/fudian-bank-credit-risk.pdf",
    ROOT / "public/files/industrial-heritage-renewal.pdf",
]

summary = {}
for pdf in pdfs:
    reader = PdfReader(pdf)
    page_count = len(reader.pages)
    empty_text_pages = []
    for index, page in enumerate(reader.pages, start=1):
        if not (page.extract_text() or "").strip():
            empty_text_pages.append(index)

    render_dir = OUT / pdf.stem
    render_dir.mkdir(parents=True, exist_ok=True)
    prefix = render_dir / "page"
    subprocess.run(
        [str(PDFTOPPM), "-jpeg", "-r", "55", "-jpegopt", "quality=72", str(pdf), str(prefix)],
        check=True,
    )
    images = sorted(render_dir.glob("page-*.jpg"), key=lambda p: int(p.stem.split("-")[-1]))
    if len(images) != page_count:
        raise RuntimeError(f"Rendered {len(images)} of {page_count} pages for {pdf.name}")

    contact_sheets = []
    for chunk_start in range(0, len(images), 50):
        chunk = images[chunk_start:chunk_start + 50]
        thumb_w, thumb_h = 170, 240
        cell_w, cell_h = 190, 270
        cols = 5
        rows = (len(chunk) + cols - 1) // cols
        sheet = Image.new("RGB", (cell_w * cols, cell_h * rows), "#d9d9d9")
        draw = ImageDraw.Draw(sheet)
        for offset, path in enumerate(chunk):
            with Image.open(path) as source:
                thumb = ImageOps.contain(source.convert("RGB"), (thumb_w, thumb_h))
            x = (offset % cols) * cell_w + (cell_w - thumb.width) // 2
            y = (offset // cols) * cell_h + 18
            sheet.paste(thumb, (x, y))
            draw.text((x, 2), f"p.{chunk_start + offset + 1}", fill="#111111")
        sheet_path = OUT / f"{pdf.stem}-contact-{chunk_start + 1:03d}-{chunk_start + len(chunk):03d}.jpg"
        sheet.save(sheet_path, "JPEG", quality=86)
        contact_sheets.append(str(sheet_path))

    summary[pdf.name] = {
        "pages": page_count,
        "bytes": pdf.stat().st_size,
        "rendered_pages": len(images),
        "empty_text_pages": empty_text_pages,
        "contact_sheets": contact_sheets,
    }

(OUT / "qa-summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(summary, ensure_ascii=False, indent=2))
