"""Pack the local WebGL book with its textures and modules into one HTML file."""
import base64
import json
from pathlib import Path

root = Path(__file__).resolve().parent
def read(name):
    return (root / name).read_text(encoding="utf-8")

def embedded(value):
    return json.dumps(value, ensure_ascii=True, separators=(",", ":")).replace("</", "<\\/")

def data_url(asset):
    encoded = base64.b64encode(asset.read_bytes()).decode("ascii")
    return f"data:image/webp;base64,{encoded}"

modules = {
    name: read(name) for name in (
        "vendor/three.core.js",
        "vendor/three.module.js",
        "paper.js",
        "scenes.js",
        "main.js",
    )
}
assets = {path.name: data_url(path) for path in sorted((root / "assets").glob("*.webp"))}
html = read("index.html")
html = html.replace('<link rel="stylesheet" href="book.css">', "<style>\n" + read("book.css") + "\n</style>")
bootstrap = """
const compiled = {};
const resolve = (name, dependencies={}) => {
  let source = moduleText[name];
  for (const [relative, url] of Object.entries(dependencies)) {
    source = source.replaceAll("'" + relative + "'", "'" + url + "'");
  }
  return compiled[name] = URL.createObjectURL(new Blob([source], {type:'text/javascript'}));
};
resolve('vendor/three.core.js');
resolve('vendor/three.module.js', {'./three.core.js':compiled['vendor/three.core.js']});
resolve('paper.js', {'./vendor/three.module.js':compiled['vendor/three.module.js']});
resolve('scenes.js', {'./paper.js':compiled['paper.js']});
const entry = resolve('main.js', {'./paper.js':compiled['paper.js'], './scenes.js':compiled['scenes.js']});
import(entry).catch(error => {
  console.error(error);
  document.getElementById('fault').hidden = false;
});
"""
script = (
    '<script>\n"use strict";\n'
    + "globalThis.soundArchiveAssets = " + embedded(assets) + ";\n"
    + "const moduleText = " + embedded(modules) + ";\n"
    + bootstrap
    + "</script>"
)
html = html.replace('<script type="module" src="main.js"></script>', script)
(root / "Sound-Archive-3D.html").write_text(html, encoding="utf-8")

