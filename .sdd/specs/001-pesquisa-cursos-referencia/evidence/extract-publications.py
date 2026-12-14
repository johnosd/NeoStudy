from pathlib import Path
import json
from html.parser import HTMLParser
import pymupdf

ROOT = Path(__file__).resolve().parents[4]
EVIDENCE = Path(__file__).resolve().parent
report = json.loads((EVIDENCE / "collection-public-reviewed.json").read_text(encoding="utf-8"))
out = EVIDENCE / "derived"
out.mkdir(exist_ok=True)
images = EVIDENCE / "pdf-checks"
images.mkdir(exist_ok=True)

class PublicationText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.parts = []
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
        if not self.skip and tag in ("p", "div", "li", "h1", "h2", "h3", "h4", "h5", "h6", "br", "section", "tr"):
            self.parts.append("\n")
    def handle_endtag(self, tag):
        if tag in ("script", "style") and self.skip:
            self.skip -= 1
        elif not self.skip and tag in ("p", "div", "li", "h1", "h2", "h3", "h4", "h5", "h6", "section", "tr"):
            self.parts.append("\n")
    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)
    def text(self):
        # Normalizes whitespace only; no summarization or content length limit.
        return "\n".join(" ".join(line.split()) for line in "".join(self.parts).splitlines() if line.strip())

entries = []
for material in report["materials"]:
    if material.get("derivedFrom"):
        continue
    source = Path(material["path"])
    ref = material["referenceId"]
    if material["mediaType"] == "application/pdf":
        doc = pymupdf.open(source)
        chunks = []
        candidates = []
        for index, page in enumerate(doc):
            text = page.get_text("text", sort=True)
            chunks.append(f"\n\n--- Página {index+1} ---\n\n" + text)
            if any(word in text.lower() for word in ("curriculum", "module 13", "course 1", "course 5")):
                candidates.append(index)
        page_count = len(doc)
        image_paths = []
        for index in candidates[:2] or [0]:
            dest = images / f"{ref}-page-{index+1}.png"
            doc[index].get_pixmap(matrix=pymupdf.Matrix(1,1)).save(str(dest))
            image_paths.append(str(dest))
        doc.close()
        extracted = "".join(chunks)
    else:
        parser = PublicationText()
        parser.feed(source.read_text(encoding="utf-8", errors="replace"))
        extracted = parser.text()
        page_count = None
        image_paths = []
    dest = out / f"{ref}-publication.txt"
    dest.write_text(extracted, encoding="utf-8")
    entries.append({
        "referenceId": ref, "originalId": material["id"], "sourceUrl": material["sourceUrl"],
        "obtainedAt": material["obtainedAt"], "kind": material["kind"], "mediaType": material["mediaType"],
        "captureMode": material["captureMode"], "originalPath": str(source), "textPath": str(dest),
        "characters": len(extracted), "pageCount": page_count, "images": image_paths
    })
(EVIDENCE / "extraction-index.json").write_text(json.dumps(entries, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(entries, ensure_ascii=False, indent=2))
