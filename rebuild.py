"""Run from any directory after editing dist/index.html or dist/bay.png."""
from pathlib import Path
import base64, re, subprocess, shutil
root = Path(__file__).resolve().parent / "dist"
web = root / "index.html"
html = web.read_text(encoding="utf-8")
def b64(raw):
    return base64.b64encode(raw).decode("ascii")
markup = html[html.index("<main>"):html.index("</main>")+7]
html, hits = re.subn(r"(function atobMarkup\(\).*?atob\(')[A-Za-z0-9+/=]+('\))", lambda m: m[1]+b64(markup.encode())+m[2], html, flags=re.S)
assert hits == 1, "Check atobMarkup before rebuilding."
assert 'url(bay.png)' in html.split('</style>')[0]
studio, hits = re.subn('<a [^>]*>Download blank creator</a>', '', html)
assert hits == 1, "Check the blank creator download link."
studio = studio.replace("url(bay.png)", "url(data:image/png;base64,"+b64((root/"bay.png").read_bytes())+")", 1)
if shutil.which("node"):
    script = html.split("<script id=gameCode>",1)[1].split("</script>",1)[0]
    subprocess.run(["node","--check","-"], input=script.encode(),check=True)
web.write_text(html,encoding="utf-8")
(root / "Gift-Studio.html").write_text(studio,encoding="utf-8")
print("Updated the embedded recipient layout and offline creator.")
